import { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { updateProduct } from "../redux/action"
import "../style/AddProduct.css"

const EditProduct = () => {
  const { id } = useParams()
  const products = useSelector((state) => state.products)
  const product = products.find((p) => p.id === Number(id))

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: product?.title ?? "",
    price: product?.price ?? "",
    description: product?.description ?? "",
  })

  if (!product) {
    return (
      <section className="nb-form-page">
        <div className="nb-form-card">
          <div className="nb-form-header">
            <span className="nb-form-tag" style={{ backgroundColor: "var(--nb-yellow, #ffd000)" }}>
              404
            </span>
            <h2 className="nb-form-title">Product Not Found</h2>
          </div>
          <button
            type="button"
            className="nb-submit-btn"
            onClick={() => navigate("/products")}
          >
            Back to Blogs
          </button>
        </div>
      </section>
    )
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(updateProduct({
      id: product.id,
      title: form.title,
      price: Number(form.price),
      description: form.description,
    }))
    navigate("/products")
  }

  return (
    <section className="nb-form-page">
      <div className="nb-form-card">
        <div className="nb-form-header">
          <span className="nb-form-tag" style={{ backgroundColor: "var(--nb-cyan, #00e5ff)" }}>
            EDIT POST
          </span>
          <h2 className="nb-form-title">Edit Blog</h2>
        </div>

        <form onSubmit={handleSubmit} className="nb-form">
          <div className="nb-field">
            <label htmlFor="title" className="nb-label">Title</label>
            <input
              id="title"
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter blog title..."
              className="nb-input"
            />
          </div>

          <div className="nb-field">
            <label htmlFor="price" className="nb-label">Price</label>
            <input
              id="price"
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="0"
              className="nb-input"
            />
          </div>

          <div className="nb-field">
            <label htmlFor="description" className="nb-label">Description</label>
            <input
              id="description"
              type="text"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Write a short description..."
              className="nb-input"
            />
          </div>

          <button type="submit" className="nb-submit-btn">
            Update
          </button>
        </form>
      </div>
    </section>
  )
}

export default EditProduct