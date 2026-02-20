import React, { useState } from "react"; // ✅ useState add kiya
import { Link, useLocation } from "react-router-dom";
import "../css/navbar.css";

function Navbar() {
  const location = useLocation();
  const isProductPage = location.pathname === "/product";

  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header id="full_nav">
      <div className="header">
        <div className="container">
          <nav className="navbar">
            <Link to="/" className="logo">AgroFarm</Link>

            
            <ul className={`nav-links ${isOpen ? "active" : ""}`}>
              <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
              <li><Link to="/about" onClick={() => setIsOpen(false)}>About</Link></li>
              <li><Link to="/product" onClick={() => setIsOpen(false)}>Product</Link></li>
              <li><Link to="/login" onClick={() => setIsOpen(false)}>Login</Link></li>
              <li><Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>
            </ul>

            
            <div className="menu-toggle" onClick={toggleMenu}>
              {isOpen ? "✖" : "☰"}
            </div>

           
            {isProductPage && (
              <div className="nav-actions">
                <input
                  type="text"
                  placeholder="Search products..."
                />
                <Link to="/cart" className="cart-btn">
                  Cart <i className="fas fa-shopping-basket"></i>
                </Link>
              </div>
            )}

            <div className="header_right">
              <span>Call us!</span>
              <span className="phone_no">+91 9009395674</span>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Navbar;