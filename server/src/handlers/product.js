const { getProductById } = require("../db/products")

const getProduct = (req, res) => {
    const { id } = req.params
    const product = getProductById(id)
    if (!product) res.status(404).json({ error: "" })
    res.json({ data: product })
}

module.exports = { getProduct }