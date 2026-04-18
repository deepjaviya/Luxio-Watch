<!-- import React, { useState } from "react";

const App = () => {
  const [testimonials, setTestimonials] = useState([
    {
      id: 1,
      name: "Raj Patel",
      message: "LUXIO watches are amazing!",
      image: "https://via.placeholder.com/80"
    },
    {
      id: 2,
      name: "Anjali Mehta",
      message: "Great quality and stylish design.",
      image: "https://via.placeholder.com/80"
    }
  ]);

  const [formData, setFormData] = useState({
    name: "",
    message: "",
    image: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTestimonial = {
      id: Date.now(),
      ...formData
    };
    setTestimonials(prev => [newTestimonial, ...prev]); // Add new one at top
    setFormData({ name: "", message: "", image: "" }); // Reset form
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Customer Testimonials</h2>

      {/* Testimonials List */}
      <div className="row mb-5">
        {testimonials.map((t) => (
          <div className="col-md-4 mb-4" key={t.id}>
            <div className="card p-3 text-center shadow-sm h-100">
              <img
                src={t.image}
                alt={t.name}
                className="rounded-circle mx-auto mb-3"
                style={{ width: "80px", height: "80px", objectFit: "cover" }}
              />
              <h5>{t.name}</h5>
              <p className="text-muted">"{t.message}"</p>
            </div>
          </div>
        ))}
      </div>

      {/* Add New Review Form */}
      <h4 className="mb-3">Add Your Review</h4>
      <form onSubmit={handleSubmit} className="mb-5">
        <div className="mb-3">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <textarea
            name="message"
            placeholder="Your Review"
            className="form-control"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
        </div>
        <div className="mb-3">
          <input
            type="url"
            name="image"
            placeholder="Image URL"
            className="form-control"
            value={formData.image}
            onChange={handleChange}
          />
        </div>
        <button type="submit" className="btn btn-primary">Submit Review</button>
      </form>
    </div>
  );
};

export default App; -->




import React, { useState } from 'react';
import { FaSearch, FaShoppingBag, FaBars, FaTimes } from 'react-icons/fa';
import "../styles/Navbar.css";
import Logo from "../assets/images/logo/Logo.png";
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Navbar() {
  const products = useSelector((state) => state.cart.products);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid navbar-wrapper">

          {/* Top row for mobile */}
          <div className="navbar-top">
            <div className="nav-logo" style={{ backgroundImage: `url(${Logo})` }}></div>

            <div className="nav-icons-mobile">
              <button className="icon-btn">
                <FaSearch size={20} />
              </button>
              <Link to="/cart" className="icon-btn cart-mobile">
                <FaShoppingBag size={20} />
                {products.length > 0 && (
                  <span className='cart-number'>{products.length}</span>
                )}
              </Link>
            </div>
          </div>

          {/* Menu toggle - only visible on mobile */}
          <button
            className="navbar-toggler"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <FaTimes size={25} /> : <FaBars size={25} />}
          </button>

          {/* Menu items */}
          <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}>
            <ul className="navbar-nav me-auto mb-2 mb-lg-0" onClick={() => setMenuOpen(false)}>
              <li className="nav-item"><NavLink to="/" className="nav-link">Home</NavLink></li>
              <li className="nav-item"><NavLink to="/about" className="nav-link">About Us</NavLink></li>
              <li className="nav-item"><NavLink to="/mensproduct" className="nav-link">Men</NavLink></li>
              <li className="nav-item"><NavLink to="/womensproduct" className="nav-link">Women</NavLink></li>
              <li className="nav-item"><NavLink to="/blog" className="nav-link">Blog</NavLink></li>
              <li className="nav-item"><NavLink to="/contact" className="nav-link">Contact</NavLink></li>
            </ul>

            {/* Desktop search + cart */}
            <div className="desktop-actions">
              <input type="search" className="search-input" placeholder="Search movie-series" />
              <Link to="/cart" className="cart-btn">
                <FaShoppingBag className='cart-icon' />
                {products.length > 0 && (
                  <span className='cart-number'>{products.length}</span>
                )}
              </Link>
              <div className='nav-login'>
                <Link to="/login" className="login-link">Login</Link>
                <Link to="/register" className="register-link">Register</Link>
              </div>
            </div>
          </div>

        </div>
      </nav>
    </header>
  );
}

export default Navbar;
