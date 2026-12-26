const { getDb } = require("./index")

const checkout = (userId, address) => {
    const db = getDb()

    const tx = db.transaction(() => {
        const items = db.prepare(`
            SELECT c.product_id, c.quantity, p.name, p.price, p.stock
            FROM cart_items c
            JOIN products p ON p.id = c.product_id
            WHERE c.user_id = ?
        `).all(userId)

        if (items.length === 0) {
            throw new Error("Cart is empty")
        }

        for (const item of items) {
            if (item.stock < item.quantity) {
                throw new Error(`Not enough stock for: ${item.name}`)
            }
        }

        const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

        const orderInfo = db.prepare(`
            INSERT INTO orders (user_id, total, address)
            VALUES (?, ?, ?)
        `).run(userId, total, address)

        const orderId = orderInfo.lastInsertRowid

        const insertItem = db.prepare(`
            INSERT INTO order_items (order_id, product_id, product_name, price, quantity)
            VALUES (?, ?, ?, ?, ?)
        `)
        const decStock = db.prepare(`
            UPDATE products SET stock = stock - ? WHERE id = ?
        `)

        for (const item of items) {
            insertItem.run(orderId, item.product_id, item.name, item.price, item.quantity)
            decStock.run(item.quantity, item.product_id)
        }

        db.prepare("DELETE FROM cart_items WHERE user_id = ?").run(userId)

        return orderId
    })

    return tx()
}

const getOrderById = (id) => {
    const db = getDb()

    const order = db.prepare("SELECT * FROM orders WHERE id = ?").get(id)
    if (!order) return null

    order.items = db.prepare(`
        SELECT * FROM order_items WHERE order_id = ?
    `).all(id)

    return order
}

const getOrdersByUser = (userId) => {
    return getDb().prepare(`
        SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC
    `).all(userId)
}

const getAllOrders = () => {
    return getDb().prepare("SELECT * FROM orders ORDER BY created_at DESC").all()
}

const updateOrderStatus = (id, status) => {
    const allowed = ["pending", "paid", "shipped", "delivered", "cancelled"]
    if (!allowed.includes(status)) {
        throw new Error(`Invalid status: ${status}`)
    }

    const info = getDb().prepare(`
        UPDATE orders
        SET status = ?, updated_at = datetime('now')
        WHERE id = ?
    `).run(status, id)

    return info.changes > 0
}

const cancelOrder = (orderId) => {
    const db = getDb()

    const tx = db.transaction(() => {
        const order = db.prepare("SELECT * FROM orders WHERE id = ?").get(orderId)
        if (!order) throw new Error("Order not found")
        if (order.status === "cancelled") throw new Error("Already cancelled")
        if (order.status === "delivered") throw new Error("Cannot cancel delivered order")

        const items = db.prepare(`
            SELECT product_id, quantity FROM order_items
            WHERE order_id = ? AND product_id IS NOT NULL
        `).all(orderId)

        const incStock = db.prepare(`
            UPDATE products SET stock = stock + ? WHERE id = ?
        `)

        for (const item of items) {
            incStock.run(item.quantity, item.product_id)
        }

        db.prepare(`
            UPDATE orders SET status = 'cancelled', updated_at = datetime('now')
            WHERE id = ?
        `).run(orderId)

        return true
    })

    return tx()
}

const deleteOrder = (id) => {
    return getDb().prepare("DELETE FROM orders WHERE id = ?").run(id).changes > 0
}

module.exports = {
    checkout,
    getOrderById,
    getOrdersByUser,
    getAllOrders,
    updateOrderStatus,
    cancelOrder,
    deleteOrder,
}