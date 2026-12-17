import { Link } from "react-router-dom"
import "../style/Home.css"

const Home = () => {
  return (
    <section className="nb-home">
      <div className="nb-home-hero">
        <span className="nb-home-eyebrow">DEV.STACK // 2026</span>
        <h2 className="nb-home-title">
          Welcome to <span className="nb-home-highlight">my Blog</span>
        </h2>
        <p className="nb-home-subtitle">
          No fluff. No filler. Just bold thoughts, tutorials, and posts straight from the stack.
        </p>

        <div className="nb-home-actions">
          <Link to="/products" className="nb-home-btn nb-home-btn-primary">
            Explore Blogs
          </Link>
          <Link to="/add" className="nb-home-btn nb-home-btn-secondary">
            + Add Post
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Home