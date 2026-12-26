const {
    createProduct,
    getProductById,
    getAllProducts,
    getProductsByCategory: dbGetByCategory,
    updateProduct,
    deleteProduct: dbDeleteProduct,
} = require("../db/products")

const getProducts = (req, res) => {
    res.json(getAllProducts())
}

const getProductsByCategory = (req, res) => {
    const categoryId = Number(req.params.categoryId)
    if (!Number.isInteger(categoryId)) {
        return res.status(400).json({ error: "Invalid categoryId" })
    }

    res.json(dbGetByCategory(categoryId))
}

const getProduct = (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "Invalid id" })
    }

    const product = getProductById(id)
    if (!product) {
        return res.status(404).json({ error: "Product not found" })
    }

    res.json(product)
}

const postProduct = (req, res) => {
    const { name, price } = req.body

    if (!name || price === undefined) {
        return res.status(400).json({ error: "name and price required" })
    }

    if (typeof price !== "number" || price < 0) {
        return res.status(400).json({ error: "Invalid price" })
    }

    const id = createProduct(req.body)
    res.status(201).json(getProductById(id))
}

const putProduct = (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "Invalid id" })
    }

    const ok = updateProduct(id, req.body)
    if (!ok) {
        return res.status(404).json({ error: "Product not found" })
    }

    res.json(getProductById(id))
}

const deleteProduct = (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "Invalid id" })
    }

    const ok = dbDeleteProduct(id)
    if (!ok) {
        return res.status(404).json({ error: "Product not found" })
    }

    res.status(204).end()
}

module.exports = {
    getProducts,
    getProductsByCategory,
    getProduct,
    postProduct,
    putProduct,
    deleteProduct,
}