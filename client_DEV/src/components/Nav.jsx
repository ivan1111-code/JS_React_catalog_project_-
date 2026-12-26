import { useAuth } from "../store/auth"
import { useCart } from "../store/cart"

const Nav = ({ navigate, page }) => {
    const { user, logout } = useAuth()
    const { count } = useCart()

    const link = (name, label) => {
        const active = page.name === name
        return (
            <button
                className={active ? "nav-link active" : "nav-link"}
                onClick={() => navigate(name)}
            >
                {label}
            </button>
        )
    }

    return (
        <nav className="nav">
            <div className="nav-brand" onClick={() => navigate("products")}>
                Shop
            </div>
            <div className="nav-links">
                {link("products", "Products")}
                {user && link("cart", `Cart (${count()})`)}
                {user && link("orders", "Orders")}
            </div>
            <div className="nav-user">
                {user ? (
                    <>
                        <span className="nav-name">{user.login}</span>
                        <button className="btn btn-ghost" onClick={logout}>
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        {link("login", "Login")}
                        {link("register", "Register")}
                    </>
                )}
            </div>
        </nav>
    )
}

export default Nav