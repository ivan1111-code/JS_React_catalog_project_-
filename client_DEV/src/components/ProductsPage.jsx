import { useEffect } from "react"
import { useProducts } from "../store/products"
import { useAuth } from "../store/auth"
import { useCart } from "../store/cart"

const ProductsPage = ({ navigate }) => {
    const { products, loading, error, fetchProducts } = useProducts()
    const { user } = useAuth()
    const { add } = useCart()

    useEffect(() => {
        fetchProducts()
    }, [])

    if (loading) return <div className="page">Loading...</div>
    if (error) return <div className="page error">{error}</div>

    return (
        <div className="page">
            <h1 className="page-title">Products</h1>

            <div className="grid">
                {products.map((p) => (
                    <div className="card" key={p.id}>
                        <div className="card-image">
                            <span className="card-image-text">{p.name[0]}</span>
                        </div>
                        <div className="card-body">
                            <h3
                                className="card-title"
                                onClick={() => navigate("product", { id: p.id })}
                            >
                                {p.name}
                            </h3>
                            <p className="card-desc">{p.description}</p>
                            <div className="card-footer">
                                <span className="price">${p.price.toFixed(2)}</span>
                                <span className="stock">Stock: {p.stock}</span>
                            </div>
                            {user && (
                                <button
                                    className="btn btn-primary btn-block"
                                    onClick={() => add(user.id, p.id, 1)}
                                    disabled={p.stock === 0}
                                >
                                    Add to cart
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ProductsPage