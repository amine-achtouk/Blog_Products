import { useState } from "react"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { addProduct } from "../redux/action"
import "../style/AddProduct.css"

const AddProduct = () => {
  const [form, setForm] = useState({ title: "", price: "", description: "" })
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.title.trim() === "" || form.price === "" || form.description.trim() === "") return

    dispatch(addProduct({
      id: Date.now(),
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
          <span className="nb-form-tag">NEW POST</span>
          <h2 className="nb-form-title">Add Blog</h2>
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
            Add
          </button>
        </form>
      </div>
    </section>
  )
}

export default AddProduct