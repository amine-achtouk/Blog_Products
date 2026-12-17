import { Link } from "react-router-dom"
import { useDispatch } from "react-redux"
import { deleteProduct } from "../redux/action"
import "../style/ProductCard.css"

const ProductCard = ({ product }) => {
  const dispatch = useDispatch()

  return (
    <article className="nb-card">
      <div className="nb-card-body">
        <span className="nb-card-tag">POST</span>
        <h2 className="nb-card-title">{product.title}</h2>
        <p className="nb-card-desc">{product.description}</p>
      </div>

      <div className="nb-card-actions">
        <Link to={`/products/${product.id}`} className="nb-btn nb-btn-details">
          Details
        </Link>
        <Link to={`/edit/${product.id}`} className="nb-btn nb-btn-edit">
          Edit
        </Link>
        <button
          type="button"
          className="nb-btn nb-btn-delete"
          onClick={() => dispatch(deleteProduct(product.id))}
        >
          Delete
        </button>
      </div>
    </article>
  )
}

export default ProductCard