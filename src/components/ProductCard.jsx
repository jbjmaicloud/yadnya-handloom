import React from "react";
import "./ProductCard.css";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ image, name, price }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/product", {
      state: {
        image,
        name,
        price,
        desc: "Elegant handcrafted saree perfect for weddings & festivals."
      }
    });
  };

  return (
    <div className="product-card" onClick={handleClick}>

      <div className="image-container">
        <img src={image} alt={name} />
      </div>

      <div className="product-info">
        <h3>{name}</h3>
        <p className="price">{price}</p>

        <button className="cart-btn">
          Add to Cart
        </button>
      </div>

    </div>
  );
};

export default ProductCard;