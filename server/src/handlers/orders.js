const {
    checkout,
    getOrderById,
    getOrdersByUser,
    getAllOrders,
    updateOrderStatus,
    cancelOrder,
    deleteOrder: dbDeleteOrder,
} = require("../db/orders")

const getOrders = (req, res) => {
    if (req.params.userId) {
        const userId = Number(req.params.userId)
        if (!Number.isInteger(userId)) {
            return res.status(400).json({ error: "Invalid userId" })
        }
        return res.json(getOrdersByUser(userId))
    }

    res.json(getAllOrders())
}

const getOrder = (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "Invalid id" })
    }

    const order = getOrderById(id)
    if (!order) {
        return res.status(404).json({ error: "Order not found" })
    }

    res.json(order)
}

const postOrder = (req, res) => {
    const { user_id, address } = req.body

    if (!user_id || !address) {
        return res.status(400).json({ error: "user_id and address required" })
    }

    try {
        const id = checkout(user_id, address)
        res.status(201).json(getOrderById(id))
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

const putOrderStatus = (req, res) => {
    const id = Number(req.params.id)
    const { status } = req.body

    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "Invalid id" })
    }

    try {
        const ok = updateOrderStatus(id, status)
        if (!ok) {
            return res.status(404).json({ error: "Order not found" })
        }
        res.json(getOrderById(id))
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

const postOrderCancel = (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "Invalid id" })
    }

    try {
        cancelOrder(id)
        res.json(getOrderById(id))
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

const deleteOrder = (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "Invalid id" })
    }

    const ok = dbDeleteOrder(id)
    if (!ok) {
        return res.status(404).json({ error: "Order not found" })
    }

    res.status(204).end()
}

module.exports = {
    getOrders,
    getOrder,
    postOrder,
    putOrderStatus,
    postOrderCancel,
    deleteOrder,
}