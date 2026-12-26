import { useEffect } from "react"
import { useOrders } from "../store/orders"
import { useAuth } from "../store/auth"

const OrderPage = ({ id, navigate }) => {
    const { user } = useAuth()
    const { order, loading, error, fetchOrder, cancel } = useOrders()

    useEffect(() => {
        fetchOrder(id)
    }, [id])

    if (loading) return <div className="page">Loading...</div>
    if (error) return <div className="page error">{error}</div>
    if (!order) return null

    const canCancel =
        order.status === "pending" || order.status === "paid"

    return (
        <div className="page">
            <button className="link" onClick={() => navigate("orders")}>
                ← Back to orders
            </button>

            <h1 className="page-title">Order #{order.id}</h1>

            <div className="order-info">
                <div className="order-info-row">
                    <span>Status</span>
                    <span className={`status status-${order.status}`}>{order.status}</span>
                </div>
                <div className="order-info-row">
                    <span>Address</span>
                    <span>{order.address}</span>
                </div>
                <div className="order-info-row">
                    <span>Created</span>
                    <span>{order.created_at}</span>
                </div>
                <div className="order-info-row">
                    <span>Total</span>
                    <strong>${order.total.toFixed(2)}</strong>
                </div>
            </div>

            <h2 className="page-subtitle">Items</h2>

            <div className="cart">
                {order.items.map((item) => (
                    <div className="cart-item" key={item.id}>
                        <div className="cart-item-info">
                            <h3 className="cart-item-name">{item.product_name}</h3>
                            <span className="cart-item-price">${item.price.toFixed(2)} × {item.quantity}</span>
                        </div>
                        <span className="cart-item-subtotal">
                            ${(item.price * item.quantity).toFixed(2)}
                        </span>
                    </div>
                ))}
            </div>

            {user?.is_admin === 1 && canCancel && (
                <button className="btn btn-danger" onClick={() => cancel(order.id)}>
                    Cancel order
                </button>
            )}
        </div>
    )
}

export default OrderPage