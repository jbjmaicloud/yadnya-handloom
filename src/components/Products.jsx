import React from "react";
import "./Products.css";
import { useNavigate } from "react-router-dom";

/* 🔥 Slick Slider */
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

/* Product Images */
import saree1 from "../assets/images/saree1.jpg";
import saree2 from "../assets/images/saree2.jpg";
import saree3 from "../assets/images/saree3.jpg";
import saree4 from "../assets/images/saree4.jpg";
import saree5 from "../assets/images/saree5.jpg";
import saree6 from "../assets/images/saree6.jpg";

/* Category Images */
import cat1 from "../assets/images/category1.png";
import cat2 from "../assets/images/category2.png";
import cat3 from "../assets/images/category3.png";
import cat4 from "../assets/images/category4.png";
import cat5 from "../assets/images/category5.png";
import cat6 from "../assets/images/category6.png";
import cat7 from "../assets/images/category7.png";
import cat8 from "../assets/images/category8.png";

import ProductCard from "./ProductCard";

const products = [
  { image: saree1, name: "Banarasi Silk Saree", price: "₹5,000" },
  { image: saree2, name: "Pure Cotton Saree", price: "₹3,000" },
  { image: saree3, name: "Designer Wedding Saree", price: "₹9,000" },
  { image: saree4, name: "Maheshwari Saree", price: "₹9,000" },
  { image: saree5, name: "Silk Saree", price: "₹9,000" },
  { image: saree6, name: "Kanjivaram Saree", price: "₹9,000" },
];

const Products = () => {
  const navigate = useNavigate();

  /* 🔥 Slider Settings */
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 1,

  responsive: [
    {
      breakpoint: 1024,
      settings: { slidesToShow: 3 }
    },
    {
      breakpoint: 768,
      settings: { slidesToShow: 2 }
    },
    {
  breakpoint: 600,
  settings: {
    slidesToShow: 1,
    slidesToScroll: 1
  }
}
  ]
};

  return (
    <>
      {/* ================= OUR COLLECTION ================= */}
      <section className="products-section">
        <h2 className="section-title">Our Collection</h2>

        <Slider {...settings}>
          {products.map((item, index) => (
            <div className="slide-item" key={index}>
              <ProductCard
                image={item.image}
                name={item.name}
                price={item.price}
              />
            </div>
          ))}
        </Slider>
      </section>

      {/* ================= CATEGORY ================= */}
      <section className="category-section">
        <h2 className="section-title">Shop By Category</h2>

        <div className="category-grid">
          <div className="category-card" onClick={() => navigate("/category/munia")}>
            <img src={cat1} alt="Munia Paithani" />
            <div className="category-text">MUNIA PAITHANI</div>
          </div>

          <div className="category-card" onClick={() => navigate("/category/brocade")}>
            <img src={cat2} alt="Brocade Paithani" />
            <div className="category-text">BROCADE PAITHANI</div>
          </div>

          <div className="category-card" onClick={() => navigate("/category/traditinalpallu")}>
            <img src={cat3} alt="Traditional Pallu Paithani" />
            <div className="category-text">TRADITIONAL PALLU PAITHANI</div>
          </div>

          <div className="category-card" onClick={() => navigate("/category/handloom")}>
            <img src={cat4} alt="Handloom Paithani" />
            <div className="category-text">HANDLOOM PAITHANI</div>
          </div>

          <div className="category-card" onClick={() => navigate("/category/peshwai")}>
            <img src={cat5} alt="Peshwai Paithani" />
            <div className="category-text">PESHWAI PAITHANI</div>
          </div>

          <div className="category-card" onClick={() => navigate("/category/designer")}>
            <img src={cat6} alt="Designer Paithani" />
            <div className="category-text">DESIGNER PAITHANI</div>
          </div>

          <div className="category-card" onClick={() => navigate("/category/tissue")}>
            <img src={cat7} alt="Tissue Paithani" />
            <div className="category-text">TISSUE PAITHANI</div>
          </div>

          <div className="category-card" onClick={() => navigate("/category/maharani")}>
            <img src={cat8} alt="Maharani Paithani" />
            <div className="category-text">MAHARANI PAITHANI</div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Products;