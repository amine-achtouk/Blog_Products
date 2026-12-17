import { useSelector } from "react-redux"
import ProductCard from "../components/ProductCard"
import { Link } from "react-router-dom"
import { useState } from "react"
import "../style/Product.css"

const Product = () => {
  const [search, setSearch] = useState("")
  const products = useSelector((state) => state.products)

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <section className="nb-products-page">
      <div className="nb-products-toolbar">
        <div className="nb-count-badge">
          Total Blogs: <span>{products.length}</span>
        </div>

        <input
          type="text"
          placeholder="Search by Title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="nb-search-input"
        />

        <Link to="/add" className="nb-add-link">
          + Add Blog
        </Link>
      </div>

      {filtered.length === 0 && (
        <div className="nb-empty-state">
          <p>No products found</p>
        </div>
      )}

      <div className="nb-products-grid">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default Product