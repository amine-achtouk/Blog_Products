import { Link, useParams } from "react-router-dom"
import { useSelector } from "react-redux"
import "../style/ProductDetails.css"

const ProductDetails = () => {
  const { id } = useParams()
  const products = useSelector((state) => state.products)
  const product = products.find((p) => p.id === Number(id))

  if (!product) {
    return (
      <section className="nb-details-page">
        <div className="nb-details-card">
          <span className="nb-details-tag nb-details-tag-warn">404</span>
          <h3 className="nb-details-title">Product Not Found</h3>
          <div className="nb-details-actions">
            <Link to="/products" className="nb-details-btn nb-details-btn-back">
              Back to Blogs
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="nb-details-page">
      <div className="nb-details-card">
        <div className="nb-details-header">
          <span className="nb-details-tag">DETAILS</span>
          <h3 className="nb-details-title">{product.title}</h3>
        </div>

        <div className="nb-details-body">
          <div className="nb-details-block">
            <span className="nb-details-label">Description</span>
            <p className="nb-details-desc">{product.description}</p>
          </div>

          <div className="nb-details-block nb-details-price-row">
            <span className="nb-details-label">Price</span>
            <strong className="nb-details-price">{product.price}</strong>
          </div>
        </div>

        <div className="nb-details-actions">
          <Link to="/products" className="nb-details-btn nb-details-btn-back">
            Back to Blogs
          </Link>
          <Link to={`/edit/${product.id}`} className="nb-details-btn nb-details-btn-edit">
            Edit Post
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ProductDetails