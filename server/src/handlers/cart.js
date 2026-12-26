const {
    addToCart,
    getCartByUser,
    updateCartItem,
    removeFromCart,
    clearCart,
} = require("../db/cart")

const getCart = (req, res) => {
    const userId = Number(req.params.userId)
    if (!Number.isInteger(userId)) {
        return res.status(400).json({ error: "Invalid userId" })
    }

    res.json(getCartByUser(userId))
}

const postCartItem = (req, res) => {
    const { user_id, product_id, quantity } = req.body

    if (!user_id || !product_id) {
        return res.status(400).json({ error: "user_id and product_id required" })
    }

    try {
        const id = addToCart(user_id, product_id, quantity ?? 1)
        res.status(201).json({ id })
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

const putCartItem = (req, res) => {
    const id = Number(req.params.id)
    const { quantity } = req.body

    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "Invalid id" })
    }

    if (!Number.isInteger(quantity)) {
        return res.status(400).json({ error: "Invalid quantity" })
    }

    try {
        const ok = updateCartItem(id, quantity)
        if (!ok) {
            return res.status(404).json({ error: "Cart item not found" })
        }
        res.json({ ok: true })
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

const deleteCartItem = (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "Invalid id" })
    }

    const ok = removeFromCart(id)
    if (!ok) {
        return res.status(404).json({ error: "Cart item not found" })
    }

    res.status(204).end()
}

const deleteCart = (req, res) => {
    const userId = Number(req.params.userId)
    if (!Number.isInteger(userId)) {
        return res.status(400).json({ error: "Invalid userId" })
    }

    clearCart(userId)
    res.status(204).end()
}

module.exports = {
    getCart,
    postCartItem,
    putCartItem,
    deleteCartItem,
    deleteCart,
}