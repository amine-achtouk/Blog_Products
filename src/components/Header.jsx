import { Link, useLocation } from "react-router-dom"
import '../style/Header.css'

const Header = () => {
  const { pathname } = useLocation()

  return (
    <header className="nb-header">
      <div className="nb-header-inner">
        <Link to="/" className="nb-brand">
          DEV.STACK
        </Link>

        <nav className="nb-nav" aria-label="Main Navigation">
          <Link
            to="/"
            className={`nb-nav-link ${pathname === "/" ? "is-active" : ""}`}
          >
            Home
          </Link>
          <Link
            to="/products"
            className={`nb-nav-link ${pathname === "/products" ? "is-active" : ""}`}
          >
            Blogs
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header