import React from 'react'
import "../styles/Footer.css";
import Logo from "../assets/images/logo/Logo.png";
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

function Footer() {
  return (
    <>
      <footer>
        <div className="footer">
          <div className="footer-detail">
            <div className="footer-data">
              <div className="footer-logo">
                <div
                  className="logo-1"
                  style={{ backgroundImage: `url(${Logo})` }}
                ></div>
              </div>
              <div className="social" style={{display: 'flex', gap: '20px'}}>
                <FaFacebookF color="#fff" size={20} />
                <FaInstagram color="#fff" size={20} />
                <FaXTwitter color="#fff" size={20} />
                <FaYoutube color="#fff" size={20} />

              </div>
            </div>

            <div className="feature">
              <h5>Support</h5>
              <ul>
                <li>Contact Us</li>
                <li>FAQs</li>
                <li>Downloads</li>
                <li>Locate a Dealer</li>
                <li>Product Registration</li>
                <li>Spare Parts</li>
              </ul>
            </div>

            <div className="feature">
              <h5>Furrion</h5>
              <ul>
                <li>About Furrion</li>
                <li>Furrion Design</li>
                <li>Careers</li>
                <li>Newsroom</li>
                <li>Furrion Access</li>
              </ul>
            </div>

            <div className="furrion-form">
              <div className="sign-up pb-3">
                <div className="email-icon">
                  <i className="fa-solid fa-envelope" style={{ color: "#fff" }}></i>
                </div>
                <div className="line">
                  <p>Stay up to date on the latest from Furrion</p>
                </div>
              </div>

              <div className="email-address pb-4">
                <input type="email" placeholder="Enter your e-mail address" />
              </div>

              <div className="btn-box-1">
                <a href="#" className="btn-1">Sign Up</a>
              </div>
            </div>
          </div>
        </div>

        <div className="copyright">
          <div className="copy">
            <p>&#169; Copyright @ LUXIO Luxury Watch</p>
          </div>
        </div>

      </footer>
    </>
  )
}

export default Footer