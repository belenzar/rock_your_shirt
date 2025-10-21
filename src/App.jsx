import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "./App.css";
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Products from "../pages/Products";
import Navbar from "../pages/Navbar";
import ProductDetail from "../pages/ProductDetail";
import Pay from "../pages/Pay";
import ProtectedRoute from "../pages/ProtectedRoute";
import Login from "../pages/Login";
import Footer from "../pages/Footer";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [usuario, setUsuario] = useState({ nombre: "", email: "" });

  return (
    <>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/products/:categoria/:id" element={<ProductDetail />} />
        <Route
          path="/login"
          element={
            <Login
              setIsAuthenticated={setIsAuthenticated}
              setUsuario={setUsuario}
            />
          }
        />
        <Route
          path="/pay"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <Pay
                setIsAuthenticated={setIsAuthenticated}
                setUsuario={setUsuario}
                usuario={usuario}
              />
            </ProtectedRoute>
          }
        />
      </Routes>
      <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
