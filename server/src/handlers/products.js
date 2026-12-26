const { getAllProducts } = require("../db/products")

const getProducts = (req, res) => {
    const products = getAllProducts()
    res.json({ data: products })
}

module.exports = { getProducts }