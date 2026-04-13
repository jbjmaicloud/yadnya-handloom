import React from "react";
import { useParams } from "react-router-dom";
import "./CategoryPage.css";

import saree1 from "../assets/images/Cat1.jpg";
import saree2 from "../assets/images/Cat2.jpg";
import saree3 from "../assets/images/Cat3.jpg";
import saree4 from "../assets/images/Cat2-1.jpg";
import saree5 from "../assets/images/Cat2-2.jpg";
import saree6 from "../assets/images/Cat2-3.jpg";
import saree7 from "../assets/images/Cat3-1.jpg";
import saree8 from "../assets/images/Cat3-2.jpg";
import saree9 from "../assets/images/Cat3-3.jpg";

const categoryData = {
  munia: [
    {
      image: saree1,
      name: "Munia Paithani Saree",
      price: "₹12,999",
      desc: "Beautiful traditional Munia border Paithani with rich pallu design."
    },
    {
      image: saree2,
      name: "Classic Munia Silk",
      price: "₹15,499",
      desc: "Pure silk Munia Paithani perfect for weddings and festive wear."
    },
    {
      image: saree3,
      name: "Premium Munia Paithani",
      price: "₹18,999",
      desc: "Handwoven premium quality Paithani with elegant motifs."
    }
  ],
   brocade: [
    {
      image: saree4,
      name: "Brocade Paithani Saree",
      price: "₹12,999",
      desc: "Beautiful traditional brocade Paithani with rich pallu design."
    },
    {
      image: saree5,
      name: "Classic Brocade Silk",
      price: "₹15,499",
      desc: "Pure silk brocade Paithani perfect for weddings and festive wear."
    },
    {
      image: saree6,
      name: "Premium Brocade Paithani",
      price: "₹18,999",
      desc: "Handwoven premium quality Brocade Paithani with elegant motifs."
    }
  ],
   traditinalpallu: [
    {
      image: saree7,
      name: "Traditional Pallu Paithani Saree",
      price: "₹12,999",
      desc: "Beautiful traditional border Paithani with rich pallu design."
    },
    {
      image: saree8,
      name: "Classic Traditinal Pallu Silk",
      price: "₹15,499",
      desc: "Pure silk Paithani perfect for weddings and festive wear."
    },
    {
      image: saree9,
      name: "Premium Traditional Pallu Paithani",
      price: "₹18,999",
      desc: "Handwoven premium quality Paithani with elegant motifs."
    }
  ],
   handloom: [
    {
      image: saree7,
      name: "Handloom Paithani Saree",
      price: "₹12,999",
      desc: "Beautiful traditional Handloom Paithani with rich pallu design."
    },
    {
      image: saree8,
      name: "Classic Handloom Paithani Silk",
      price: "₹15,499",
      desc: "Pure silk Handloom Paithani perfect for weddings and festive wear."
    },
    {
      image: saree9,
      name: "Premium Handloom Paithani",
      price: "₹18,999",
      desc: "Handloom premium quality Paithani with elegant motifs."
    }
  ],
  peshwai: [
    {
      image: saree4,
      name: "Peshwai Paithani Saree",
      price: "₹12,999",
      desc: "Beautiful traditional Peshwai Paithani with rich pallu design."
    },
    {
      image: saree5,
      name: "Classic Peshwai Paithani",
      price: "₹15,499",
      desc: "Pure silk Peshwai Paithani perfect for weddings and festive wear."
    },
    {
      image: saree6,
      name: "Premium Peshwai Paithani",
      price: "₹18,999",
      desc: "Premium quality Peshwai Paithani with elegant motifs."
    }
  ],
  designer: [
    {
      image: saree1,
      name: "Designer Paithani Saree",
      price: "₹12,999",
      desc: "Beautiful Designer Paithani with rich pallu design."
    },
    {
      image: saree2,
      name: "Classic Designer Paithani",
      price: "₹15,499",
      desc: "Pure silk Designer Paithani perfect for weddings and festive wear."
    },
    {
      image: saree3,
      name: "Premium Designer Paithani",
      price: "₹18,999",
      desc: "Premium quality Designer Paithani with elegant motifs."
    }
  ],
   tissue: [
    {
      image: saree7,
      name: "Tissue Paithani Saree",
      price: "₹12,999",
      desc: "Beautiful Tissue Paithani with rich pallu design."
    },
    {
      image: saree8,
      name: "Classic Tissue Paithani Silk",
      price: "₹15,499",
      desc: "Pure silk Tissue Paithani perfect for weddings and festive wear."
    },
    {
      image: saree9,
      name: "Premium Tissue Paithani",
      price: "₹18,999",
      desc: "Premium quality Tissue Paithani with elegant motifs."
    }
  ],
  maharani: [
    {
      image: saree1,
      name: "Maharani Paithani Saree",
      price: "₹12,999",
      desc: "Beautiful Maharani Paithani with rich pallu design."
    },
    {
      image: saree2,
      name: "Classic Maharani Paithani",
      price: "₹15,499",
      desc: "Pure silk Maharani Paithani perfect for weddings and festive wear."
    }]
};


const CategoryPage = () => {
  const { type } = useParams();

  const products = categoryData[type] || [];

  return (
    <div className="category-page">

      {products.map((item, index) => (
        <div className="category-product" key={index}>

          {/* LEFT IMAGE */}
          <div className="category-img">
            <img src={item.image} alt={item.name} />
          </div>

          {/* RIGHT DETAILS */}
          <div className="category-details">
            <h2>{item.name}</h2>
            <p className="price">{item.price}</p>
            <p className="desc">{item.desc}</p>

            <button className="wishlist-btn">♡ Wishlist</button>
          </div>

        </div>
      ))}

    </div>
  );
};

export default CategoryPage;