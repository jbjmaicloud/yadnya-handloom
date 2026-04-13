import React from "react";
import "./About.css";
import saree from "../assets/images/saree.jpg";

const About = () => {
  return (
    <section className="about">

      <div className="about-container">

        {/* ===== TOP SECTION ===== */}
        <div className="about-top">

          {/* LEFT */}
          <div className="about-left">
            <h1>About Yadnya Handloom</h1>

            <p>
              Welcome to <b>Yadnya Handloom</b>, where tradition meets elegance. 
              We are dedicated to bringing the timeless beauty of Indian handloom 
              sarees to the modern woman, blending heritage with contemporary style.
            </p>

            <p>
              Our collections celebrate the rich legacy, 
              <b> craftsmanship</b>, and artistry of skilled Indian weavers, 
              preserving traditions that have been passed down through generations.
            </p>

            <p>
              From luxurious <b>Paithani sarees</b> to elegant silk and cotton collections, 
              each piece is thoughtfully designed to combine classic tradition with 
              modern sophistication, making every occasion truly special.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="about-right">
            <img src={saree} alt="Handloom Saree" />
          </div>

        </div>

        {/* ===== WHY SECTION ===== */}
        <div className="why-section">
          <h2>Why Choose Yadnya Handloom</h2>
          <p>
            Our mission is to support local artisans and promote handcrafted textiles 
            while delivering high-quality sarees that make every occasion special. 
            Every saree at Yadnya Handloom is a blend of tradition, craftsmanship, 
            and timeless elegance, designed to celebrate the rich heritage of Indian handlooms.
          </p>
        </div>

        {/* ===== FEATURES ===== */}
        <div className="features">

          <div className="card">
            <div className="icon">🧵</div>
            <h3>Authentic Handloom</h3>
            <p>Pure handcrafted sarees made by skilled artisans.</p>
          </div>

          <div className="card">
            <div className="icon">📜</div>
            <h3>Premium Quality</h3>
            <p>Carefully curated fabrics with superior quality.</p>
          </div>

          <div className="card">
            <div className="icon">🌸</div>
            <h3>Traditional Designs</h3>
            <p>Classic designs that celebrate Indian heritage.</p>
          </div>

          <div className="card">
            <div className="icon">🥻</div>
            <h3>Elegant Collections</h3>
            <p>Perfect sarees for weddings, festivals, and special occasions.</p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;