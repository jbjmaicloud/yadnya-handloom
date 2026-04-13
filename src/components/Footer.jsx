import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import YadnyaHaandloomLogo from "../assets/images/YadnyaHaandloomLogo.jpg";

// ✅ ICONS
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* LEFT */}
        <div className="footer-col">

         <Link 
  to="/" 
  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
>
  <img
    src={YadnyaHaandloomLogo}
    alt="Yadnya Handloom"
    className="logo-main"
    style={{ cursor: "pointer" }}
  />
</Link>

          <p>Ratnagiri - 415612, Maharashtra, India</p>
          <p>Email: yadnyahandlooms@gmail.com</p>
          <p>Phone: +91 7720089312</p>

          {/* 🔥 SOCIAL ICONS */}
          <div className="footer-social">

            <a
              href="https://www.facebook.com/share/1HYx8dV1D2/?mibextid=wwXIfr"
              target="_blank"
              rel="noreferrer"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.instagram.com/yadnyahandloom?igsh=YjZ0ZnN5a3RxcDM3&utm_source=qr"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram />
            </a>

            <a
              href="https://youtube.com/@yadnyahandloom?si=4kdEPJi0TjHCICu2"
              target="_blank"
              rel="noreferrer"
            >
              <FaYoutube />
            </a>

          </div>

        </div>

        {/* LINKS */}
        <div className="footer-col">
          <h4>Quick Links</h4>
         <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/track">Track Order</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="footer-col">
          <h4>Shop By</h4>
          <p>Handloom Paithani</p>
          <p>Jacquard Sarees</p>
          <p>Dupatta</p>
          <p>Kadiyal Sarees</p>
        </div>

        <div className="footer-col">
          <h4>Our Policies</h4>
          <p>Privacy Policy</p>
          <p>Terms & Conditions</p>
          <p>Payment Policy</p>
          <p>Shipping Policy</p>
          <p>Return & Exchange Policy</p>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">

        <div className="footer-currency">
          <select>
            <option>INR</option>
          </select>
        </div>

        <p>© 2026. All Rights Reserved by Yadnya Handloom</p>

        <div className="footer-payments">
          💳 💳 💳 💳
        </div>

      </div>

    </footer>
  );
};

export default Footer;