import React, { useState } from "react";
import "./Navbar.css";
import YadnyaHaandloomLogo from "../assets/images/YadnyaHaandloomLogo.jpg";
import { NavLink } from "react-router-dom"; // ✅ changed
import { FaHeart, FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* OVERLAY */}
      <div
        className={`menu-overlay ${menuOpen ? "active" : ""}`}
        onClick={closeMenu}
      ></div>

      <nav className="navbar">

        {/* Logo */}
        <div className="logo">
  <NavLink
    to="/"
    onClick={() => {
      closeMenu(); // close mobile menu if open
      window.scrollTo({ top: 0, behavior: "smooth" });
    }}
  >
    <img
      src={YadnyaHaandloomLogo}
      alt="Yadnya Handloom"
      className="logo-main"
      style={{ cursor: "pointer" }}
    />
  </NavLink>
</div>

        {/* SIDE DRAWER */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>

          <li>
            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "active-link" : ""
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/shop"
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "active-link" : ""
              }
            >
              Shop
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/collections"
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "active-link" : ""
              }
            >
              Collections
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "active-link" : ""
              }
            >
              About
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "active-link" : ""
              }
            >
              Contact
            </NavLink>
          </li>

        </ul>

        {/* Icons */}
        <div className="nav-icons">
          <FaHeart />
          <FaShoppingCart />
        </div>

        {/* Hamburger */}
        <div
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </nav>
    </>
  );
};

export default Navbar;