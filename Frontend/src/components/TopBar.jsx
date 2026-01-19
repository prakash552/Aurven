import React, { useState, useEffect } from 'react';
import { FaPhone, FaEnvelope } from 'react-icons/fa';
import './TopBar.css';

const TopBar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Hide the top bar when scrolling down
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setIsVisible(false);
      } 
      // Show the top bar when scrolling up toward the top
      else if (currentScrollY < lastScrollY || currentScrollY <= 50) {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  return (
    <div className={`top-bar ${isVisible ? 'visible' : 'hidden'}`}>
      <div className="top-bar-content">
        <div className="contact-info">
          <span className="email-info">
            <FaEnvelope className="contact-icon" /> 
            contact@aurven.com
          </span>
          <span className="phone-info">
            <FaPhone className="contact-icon" /> 
            +91 9876543210
          </span>
        </div>
      </div>
    </div>
  );
};

export default TopBar;