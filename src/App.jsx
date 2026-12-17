import { BrowserRouter, Routes, Route } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Product from "./pages/Product"
import ProductDetails from "./pages/ProductDetails"
import AddProduct from "./pages/AddProduct"
import EditProduct from "./pages/EditProduct"


function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Product />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/add" element={<AddProduct />} />
        <Route path="/edit/:id" element={<EditProduct />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App