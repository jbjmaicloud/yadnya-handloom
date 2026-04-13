import React from "react";
import { useLocation } from "react-router-dom";
import "./ProductDetails.css";

const ProductDetails = () => {
  const location = useLocation();
  const state = location.state;

  // ✅ FALLBACK DATA (VERY IMPORTANT)
  const product = state || {
    image: "https://via.placeholder.com/400",
    name: "Sample Saree",
    price: "₹5,000",
    desc: "This is a fallback product description."
  };

  return (
    <div className="product-details">

      <div className="details-img">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="details-info">
        <h2>{product.name}</h2>
        <p className="price">{product.price}</p>
        <p className="desc">{product.desc}</p>

       <div className="btn-group">
  <button className="cart-btn">Add to Cart</button>
  <button className="wishlist-btn">♡ Wishlist</button>
</div>
      </div>

    </div>
  );
};

export default ProductDetails;