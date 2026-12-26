const { getDb } = require("./index")

const addToCart = (userId, productId, quantity = 1) => {
    const db = getDb()

    const product = db.prepare("SELECT stock FROM products WHERE id = ?").get(productId)
    if (!product) throw new Error("Product not found")
    if (product.stock < quantity) throw new Error("Not enough stock")

    const existing = db.prepare(`
        SELECT * FROM cart_items WHERE user_id = ? AND product_id = ?
    `).get(userId, productId)

    if (existing) {
        const newQty = existing.quantity + quantity
        if (product.stock < newQty) throw new Error("Not enough stock")

        db.prepare(`
            UPDATE cart_items SET quantity = ? WHERE id = ?
        `).run(newQty, existing.id)

        return existing.id
    }

    const info = db.prepare(`
        INSERT INTO cart_items (user_id, product_id, quantity)
        VALUES (?, ?, ?)
    `).run(userId, productId, quantity)

    return info.lastInsertRowid
}

const getCartByUser = (userId) => {
    return getDb().prepare(`
        SELECT
            c.id AS cart_item_id,
            c.product_id,
            c.quantity,
            p.name,
            p.price,
            (p.price * c.quantity) AS subtotal
        FROM cart_items c
        JOIN products p ON p.id = c.product_id
        WHERE c.user_id = ?
        ORDER BY c.added_at
    `).all(userId)
}

const updateCartItem = (cartItemId, quantity) => {
    if (quantity <= 0) {
        return removeFromCart(cartItemId)
    }

    const db = getDb()

    const item = db.prepare("SELECT product_id FROM cart_items WHERE id = ?").get(cartItemId)
    if (!item) return false

    const product = db.prepare("SELECT stock FROM products WHERE id = ?").get(item.product_id)
    if (!product || product.stock < quantity) throw new Error("Not enough stock")

    const info = db.prepare(`
        UPDATE cart_items SET quantity = ? WHERE id = ?
    `).run(quantity, cartItemId)

    return info.changes > 0
}

const removeFromCart = (cartItemId) => {
    return getDb().prepare("DELETE FROM cart_items WHERE id = ?").run(cartItemId).changes > 0
}

const clearCart = (userId) => {
    return getDb().prepare("DELETE FROM cart_items WHERE user_id = ?").run(userId).changes > 0
}

module.exports = {
    addToCart,
    getCartByUser,
    updateCartItem,
    removeFromCart,
    clearCart,
}