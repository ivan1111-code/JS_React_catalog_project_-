import { useState, useEffect } from "react"
import { useAuth } from "./store/auth"
import { useCart } from "./store/cart"
import Nav from "./components/Nav"
import LoginPage from "./components/LoginPage"
import RegisterPage from "./components/RegisterPage"
import ProductsPage from "./components/ProductsPage"
import ProductPage from "./components/ProductPage"
import CartPage from "./components/CartPage"
import OrdersPage from "./components/OrdersPage"
import OrderPage from "./components/OrderPage"

const App = () => {
    const { user } = useAuth()
    const { fetchCart } = useCart()
    const [page, setPage] = useState({ name: "products" })

    useEffect(() => {
        if (user) {
            fetchCart(user.id)
        }
    }, [user])

    const navigate = (name, params = {}) => {
        setPage({ name, ...params })
    }

    const render = () => {
        switch (page.name) {
            case "login":
                return <LoginPage navigate={navigate} />
            case "register":
                return <RegisterPage navigate={navigate} />
            case "products":
                return <ProductsPage navigate={navigate} />
            case "product":
                return <ProductPage id={page.id} navigate={navigate} />
            case "cart":
                return <CartPage navigate={navigate} />
            case "orders":
                return <OrdersPage navigate={navigate} />
            case "order":
                return <OrderPage id={page.id} navigate={navigate} />
            default:
                return <ProductsPage navigate={navigate} />
        }
    }

    return (
        <div className="app">
            <Nav navigate={navigate} page={page} />
            <main className="content">{render()}</main>
        </div>
    )
}

export default App