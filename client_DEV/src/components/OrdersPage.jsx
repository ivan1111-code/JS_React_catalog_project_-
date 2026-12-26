import { useEffect } from "react"
import { useOrders } from "../store/orders"
import { useAuth } from "../store/auth"

const OrdersPage = ({ navigate }) => {
    const { user } = useAuth()
    const { orders, loading, error, fetchOrders, fetchAllOrders } = useOrders()

    useEffect(() => {
        if (user?.is_admin === 1) {
            fetchAllOrders()
        } else if (user) {
            fetchOrders(user.id)
        }
    }, [user])

    if (!user) return <div className="page">Please login</div>
    if (loading) return <div className="page">Loading...</div>
    if (error) return <div className="page error">{error}</div>

    return (
        <div className="page">
            <h1 className="page-title">Orders</h1>

            {orders.length === 0 && <p className="empty">No orders yet</p>}

            <div className="orders">
                {orders.map((o) => (
                    <div
                        className="order-card"
                        key={o.id}
                        onClick={() => navigate("order", { id: o.id })}
                    >
                        <div className="order-card-head">
                            <span className="order-id">#{o.id}</span>
                            <span className={`status status-${o.status}`}>{o.status}</span>
                        </div>
                        <div className="order-card-body">
                            <span>{o.address}</span>
                            <strong>${o.total.toFixed(2)}</strong>
                        </div>
                        <div className="order-card-foot">{o.created_at}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default OrdersPage