import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <h2 className="footer-logo">AURVÉN</h2>
            <p className="footer-tagline">Luxury Timepieces Crafted to Perfection</p>
          </div>
          
          <div className="footer-links">
            <div className="footer-column">
              <h3>Quick Links</h3>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#collections">Collections</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h3>Services</h3>
              <ul>
                <li><a href="#">Custom Orders</a></li>
                <li><a href="#">Watch Servicing</a></li>
                <li><a href="#">Authenticity Guarantee</a></li>
                <li><a href="#">Warranty</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h3>Contact Info</h3>
              <ul className="contact-list">
                <li>
                  <FaMapMarkerAlt className="contact-icon" />
                  <span>AURVÉN, Devla, Gautam Buddha Nagar</span>
                </li>
                <li>
                  <FaPhone className="contact-icon" />
                  <span>+91 6387528269</span>
                </li>
                <li>
                  <FaEnvelope className="contact-icon" />
                  <span>contact@aurven.com</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="social-media">
            <a href="#" className="social-icon"><FaFacebookF /></a>
            <a href="#" className="social-icon"><FaTwitter /></a>
            <a href="#" className="social-icon"><FaInstagram /></a>
            <a href="#" className="social-icon"><FaLinkedinIn /></a>
            <a href="#" className="social-icon"><FaYoutube /></a>
          </div>
          
          <div className="copyright">
            <p>&copy; 2026 AURVÉN. All Rights Reserved. Crafted with Precision.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;