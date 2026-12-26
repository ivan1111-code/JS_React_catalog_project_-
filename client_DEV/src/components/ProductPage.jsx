import { useEffect } from "react"
import { useProducts } from "../store/products"
import { useAuth } from "../store/auth"
import { useCart } from "../store/cart"

const ProductPage = ({ id, navigate }) => {
    const { product, loading, error, fetchProduct } = useProducts()
    const { user } = useAuth()
    const { add } = useCart()

    useEffect(() => {
        fetchProduct(id)
    }, [id])

    if (loading) return <div className="page">Loading...</div>
    if (error) return <div className="page error">{error}</div>
    if (!product) return null

    return (
        <div className="page">
            <button className="link" onClick={() => navigate("products")}>
                ← Back
            </button>

            <div className="product">
                <div className="product-image">
                    <span>{product.name[0]}</span>
                </div>
                <div className="product-info">
                    <h1 className="page-title">{product.name}</h1>
                    <p className="product-desc">{product.description}</p>
                    <div className="product-meta">
                        <span className="price price-lg">${product.price.toFixed(2)}</span>
                        <span className="stock">Stock: {product.stock}</span>
                    </div>
                    {user && (
                        <button
                            className="btn btn-primary"
                            onClick={() => add(user.id, product.id, 1)}
                            disabled={product.stock === 0}
                        >
                            Add to cart
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ProductPage