import React, { useEffect, useRef } from 'react';
import watch1 from '../assets/img1.jpg';
import watch2 from '../assets/img2.jpg';
import watch3 from '../assets/img3.jpg';
import watch4 from '../assets/img4.jpg';
import watch5 from '../assets/img5.jpg';
import './Images.css';

const Images = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const imageCards = document.querySelectorAll('.image-card');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Get the index of the card based on its position in the grid
          const cards = Array.from(entry.target.parentElement.children);
          const cardIndex = cards.indexOf(entry.target);
          
          if (entry.isIntersecting) {
            // Apply different animation classes based on position
            // First card (index 0) comes from left, second (index 1) from right, etc.
            if (cardIndex % 2 === 0) {
              entry.target.classList.add('slide-in-left');
            } else {
              entry.target.classList.add('slide-in-right');
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe each image card individually
    imageCards.forEach(card => {
      observer.observe(card);
    });

    return () => {
      imageCards.forEach(card => {
        observer.unobserve(card);
      });
    };
  }, []);

  const imageItems = [
    { id: 1, src: watch1, alt: "AURVÉN Luxury Watch Collection" },
    { id: 2, src: watch2, alt: "Premium Watch Details" },
    { id: 3, src: watch3, alt: "Craftsmanship Detail" },
    { id: 4, src: watch4, alt: "Luxury Timepiece" },
    { id: 5, src: watch5, alt: "Elegant Watch Design" },
  ];

  return (
    <section className="images-section">
      <div className="images-container">
        <h2 className="images-title">
          <span className="gold-text">PREMIUM</span> COLLECTION
        </h2>
        <div className="divider"></div>
        <p className="images-subtitle">Discover our exquisite range of luxury timepieces</p>
        
        <div className="images-grid">
          {imageItems.map((item, index) => (
            <div 
              key={item.id} 
              className="image-card"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="image-wrapper">
                <img 
                  src={item.src} 
                  alt={item.alt} 
                  className="actual-image"
                />
                <div className="image-overlay">
                  <div className="image-content">
                    <h3>Collection {item.id}</h3>
                    <p>Premium Luxury Watch</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Images;
