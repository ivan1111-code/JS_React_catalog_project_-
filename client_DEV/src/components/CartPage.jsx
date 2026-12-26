import { useState } from "react"
import { useCart } from "../store/cart"
import { useAuth } from "../store/auth"
import { useOrders } from "../store/orders"

const CartPage = ({ navigate }) => {
    const { user } = useAuth()
    const { items, update, remove, clear, total } = useCart()
    const { create } = useOrders()
    const [address, setAddress] = useState("")

    const checkout = async () => {
        if (!address.trim()) return
        const order = await create(user.id, address)
        if (order) {
            await clear(user.id)
            navigate("order", { id: order.id })
        }
    }

    if (!user) return <div className="page">Please login</div>

    if (items.length === 0) {
        return (
            <div className="page">
                <h1 className="page-title">Cart</h1>
                <p className="empty">Your cart is empty</p>
                <button className="btn btn-primary" onClick={() => navigate("products")}>
                    Go to products
                </button>
            </div>
        )
    }

    return (
        <div className="page">
            <h1 className="page-title">Cart</h1>

            <div className="cart">
                {items.map((item) => (
                    <div className="cart-item" key={item.cart_item_id}>
                        <div className="cart-item-info">
                            <h3 className="cart-item-name">{item.name}</h3>
                            <span className="cart-item-price">${item.price.toFixed(2)}</span>
                        </div>
                        <div className="cart-item-controls">
                            <button
                                className="btn btn-ghost"
                                onClick={() => update(user.id, item.cart_item_id, item.quantity - 1)}
                            >
                                −
                            </button>
                            <span className="qty">{item.quantity}</span>
                            <button
                                className="btn btn-ghost"
                                onClick={() => update(user.id, item.cart_item_id, item.quantity + 1)}
                            >
                                +
                            </button>
                            <span className="cart-item-subtotal">${item.subtotal.toFixed(2)}</span>
                            <button
                                className="btn btn-danger"
                                onClick={() => remove(user.id, item.cart_item_id)}
                            >
                                ×
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="cart-total">
                <span>Total:</span>
                <strong>${total().toFixed(2)}</strong>
            </div>

            <div className="checkout">
                <input
                    className="input"
                    placeholder="Delivery address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                />
                <button className="btn btn-primary" onClick={checkout}>
                    Checkout
                </button>
            </div>
        </div>
    )
}

export default CartPage