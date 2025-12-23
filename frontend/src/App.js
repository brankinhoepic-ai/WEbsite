import { useEffect, useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import FeaturedProducts from "./components/FeaturedProducts";
import NewArrivals from "./components/NewArrivals";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProductModal from "./components/ProductModal";
import CatalogPage from "./pages/CatalogPage";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

const HomePage = ({ products, categories, onProductClick }) => {
  const featuredProducts = products.filter(p => p.is_featured);
  const newArrivals = products.filter(p => p.is_new);

  return (
    <>
      <Hero />
      <Categories categories={categories} />
      <FeaturedProducts products={featuredProducts} onProductClick={onProductClick} />
      <NewArrivals products={newArrivals} onProductClick={onProductClick} />
      <About />
      <Contact />
    </>
  );
};

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API}/products`);
      setProducts(response.data);
    } catch (e) {
      console.error("Error fetching products:", e);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API}/categories`);
      setCategories(response.data);
    } catch (e) {
      console.error("Error fetching categories:", e);
    }
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-[#050505]">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                products={products}
                categories={categories}
                onProductClick={handleProductClick}
              />
            }
          />
          <Route
            path="/catalogo"
            element={
              <CatalogPage
                products={products}
                categories={categories}
                onProductClick={handleProductClick}
              />
            }
          />
          <Route
            path="/catalogo/:categoryId"
            element={
              <CatalogPage
                products={products}
                categories={categories}
                onProductClick={handleProductClick}
              />
            }
          />
        </Routes>
        <Footer />
        <ProductModal
          product={selectedProduct}
          isOpen={isModalOpen}
          onClose={closeModal}
        />
      </BrowserRouter>
    </div>
  );
}

export default App;
