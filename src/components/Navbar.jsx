import React, { useState } from 'react';
import { FaSearch, FaShoppingBag, FaUserCircle } from 'react-icons/fa';
import { FaBars, FaTimes } from 'react-icons/fa';
import "../styles/Navbar.css";
import Logo from "../assets/images/logo/Logo.png";
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { setSearchText } from "../redux/productSlice";
import { useDispatch } from "react-redux";


function Navbar() {
  const products = useSelector((state) => state.cart.products);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const dispatch = useDispatch();




  return (
    <header>
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          <div className="navbar-brands">
            <div className="nav-logo">
              <div className="logo" style={{ backgroundImage: `url(${Logo})` }}></div>
            </div>

            <button
              className="navbar-toggler"
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
            >
              {menuOpen ? <FaTimes size={30} /> : <FaBars size={30} />}
            </button>
          </div>

          <div className="nav-icons-mobile">
            <button
              className="icon-btn"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <FaSearch size={22} />
            </button>

            <Link to="/cart" className="icon-btn cart-mobile">
              <FaShoppingBag size={22} />
              {products.length > 0 && (
                <span className='cart-number'>{products.length}</span>
              )}
            </Link>

            <Link to="/login" className="icon-btn ">
              <FaUserCircle size={22} />
            </Link>

          </div>

          <div className={`mobile-search-bar ${searchOpen ? "open" : ""}`}>
            <input
              type="text"
              placeholder="Search..."
              className="mobile-search-input"
              autoFocus={searchOpen}
              onChange={(e) => dispatch(setSearchText(e.target.value))}
            />
          </div>


          <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`} id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0" onClick={() => setMenuOpen(false)}>
              <li className="nav-item">
                <NavLink to="/" className="nav-link">Home</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/about" className="nav-link">About Us</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/mensproduct" className="nav-link">Men</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/womensproduct" className="nav-link">Women</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/blog" className="nav-link">Blog</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/contact" className="nav-link">Contact</NavLink>
              </li>
            </ul>


            <form className="search-container">
              <input type="search" className="search-input" placeholder="Search movie-series" onChange={(e) => dispatch(setSearchText(e.target.value))} />
            </form>



            <div className='cart-btn'>
              <Link to="/cart">
                <FaShoppingBag className='cart-icon' />
                {products.length > 0 && (
                  <span className='cart-number'>{products.length}</span>
                )}
              </Link>

              <div className='nav-login'>
                <Link to="/login" style={{ textDecoration: 'none', color: 'black', borderRight: '2px solid black', paddingRight: '5px' }}>Login</Link>
                <Link to="/register" style={{ textDecoration: 'none', color: 'black' }}>Register</Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;


