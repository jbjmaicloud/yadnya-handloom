import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import CategoryPage from "./pages/CategoryPage";
import ProductDetails from "./pages/ProductDetails";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingContactButton from "./components/FloatingContactButton";
import ScrollToTop from "./components/scrolltoTop";

function App() {
  return (
    <Router>

      <Navbar />
        <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/category/:type" element={<CategoryPage />} />
        <Route path="/product" element={<ProductDetails />} />

      </Routes>
      <FloatingContactButton/>
      <Footer />
     
    </Router>
  );
}

export default App;