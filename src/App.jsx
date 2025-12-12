import React, { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchCategories } from "./features/meals/mealSlice";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductsPage from "./pages/ProductsPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import CartPage from "./pages/CartPage";
import Dashboard from "./pages/Dashboard";
import Checkout from "./pages/Checkout";
import ProductDetail from "./pages/ProductDetail";
import PrivateRoute from "./components/PrivateRoute";

export default function App() {
  const dispatch = useDispatch();
  const location = useLocation();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // مسیرهایی که نباید پس‌زمینه داشته باشند
  const noBackgroundRoutes = ["/cart", "/dashboard", "/checkout"];
  const hasBackground = !noBackgroundRoutes.includes(location.pathname);

  return (
    <div
      className="flex flex-col min-h-screen"
      style={{
        backgroundImage: hasBackground
          ? "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1950&q=80')"
          : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <Header />

      {hasBackground && (
        <div className="w-full h-[23rem] relative overflow-hidden">
          <div className="absolute flex items-center justify-center w-full h-full">
            <h1 className="text-white text-4xl font-bold">رستوران ما</h1>
          </div>
        </div>
      )}

      <main className="container mx-auto px-4 py-6 relative z-10 -mt-32 flex-1 flex justify-center items-center">
        <Routes>
          <Route path="/" element={<ProductsPage />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/checkout"
            element={
              <PrivateRoute>
                <Checkout />
              </PrivateRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
