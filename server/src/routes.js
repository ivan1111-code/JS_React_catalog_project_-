const express = require("express")
const cors = require("cors")

const {
    getUser,
    getUsers,
    postUser,
    putUser,
    deleteUser,
    postLogin,
} = require("./handlers/users")

const {
    getProduct,
    getProducts,
    getProductsByCategory,
    postProduct,
    putProduct,
    deleteProduct,
} = require("./handlers/products")

const {
    getCart,
    postCartItem,
    putCartItem,
    deleteCartItem,
    deleteCart,
} = require("./handlers/cart")

const {
    getOrder,
    getOrders,
    postOrder,
    putOrderStatus,
    postOrderCancel,
    deleteOrder,
} = require("./handlers/orders")

const route = express()

const router = () => {
    route.use(cors())
    route.use(express.json())

    route.get("/users", getUsers)
    route.get("/user/:id", getUser)
    route.post("/user", postUser)
    route.post("/login", postLogin)
    route.put("/user/:id", putUser)
    route.delete("/user/:id", deleteUser)

    route.get("/products", getProducts)
    route.get("/products/category/:categoryId", getProductsByCategory)
    route.get("/products/:id", getProduct)
    route.post("/products", postProduct)
    route.put("/products/:id", putProduct)
    route.delete("/products/:id", deleteProduct)

    route.get("/cart/:userId", getCart)
    route.post("/cart", postCartItem)
    route.put("/cart/:id", putCartItem)
    route.delete("/cart/:id", deleteCartItem)
    route.delete("/cart/user/:userId", deleteCart)

    route.get("/orders", getOrders)
    route.get("/orders/user/:userId", getOrders)
    route.get("/order/:id", getOrder)
    route.post("/order", postOrder)
    route.put("/order/:id/status", putOrderStatus)
    route.post("/order/:id/cancel", postOrderCancel)
    route.delete("/order/:id", deleteOrder)

    route.use((req, res) => {
        res.status(404).json({ error: "Not found" })
    })

    route.use((err, req, res, next) => {
        const status = err.status || 500
        const message = err.status ? err.message : "Internal server error"
        if (!err.status) console.error(err)
        res.status(status).json({ error: message })
    })

    route.listen(3000)
}

module.exports = { router }