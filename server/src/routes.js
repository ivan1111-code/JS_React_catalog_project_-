const express = require("express")
const { getProducts } = require("./handlers/products")
const { getProduct } = require("./handlers/product")

const route = express()

const router = () => {
    route.get("/products", getProducts)
    route.get("/products/:id", getProduct)
}
module.exports = { router }