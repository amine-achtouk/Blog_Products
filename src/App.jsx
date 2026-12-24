import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { useSelector } from "react-redux";
import Header from "./components/Header"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Product from "./pages/Product"
import ProductDetails from "./pages/ProductDetails"
import AddProduct from "./pages/AddProduct"
import EditProduct from "./pages/EditProduct"
import Login from "./pages/Login";
import Register from "./pages/Register";


function App() {
  const isAuthenticated = useSelector((state) => state.isAuthenticated);
  return (
    <BrowserRouter>
      {isAuthenticated && <Header />}
      <Routes>
        <Route path="/login" element={isAuthenticated ? <Navigate to="/" replace /> : <Login />} />
        <Route path="/register" element={isAuthenticated ? <Navigate to="/" replace /> : <Register />} />
        <Route path="/" element={isAuthenticated ? <Home /> : <Navigate to="/login" replace />} />
        <Route path="/products" element={isAuthenticated ? <Product /> : <Navigate to="/login" replace />} />
        <Route path="/products/:id" element={isAuthenticated ? <ProductDetails /> : <Navigate to="/login" replace />} />
        <Route path="/add" element={isAuthenticated ? <AddProduct /> : <Navigate to="/login" replace />} />
        <Route path="/edit/:id" element={isAuthenticated ? <EditProduct /> : <Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/login"} replace />} />
      </Routes>
      {isAuthenticated && <Footer />}
    </BrowserRouter>
  )
}

export default App