import { Link, useLocation } from "react-router-dom"
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../redux/action";
import '../style/Header.css'

const Header = () => {
  const { pathname } = useLocation()
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  }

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
          <button onClick={handleLogout} className="logout-btn">
              LOGOUT
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header