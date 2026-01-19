import React, { useEffect, useRef } from 'react';
import './Heritage.css';

const Heritage = () => {
  const heritageRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (heritageRef.current) {
      observer.observe(heritageRef.current);
    }

    return () => {
      if (heritageRef.current) {
        observer.unobserve(heritageRef.current);
      }
    };
  }, []);

  return (
    <section ref={heritageRef} className="heritage">
      <div className="heritage-container">
        <div className="heritage-content">
          <div className="heritage-text">
            <h2 className="heritage-title">
              <span className="gold-text">OUR HERITAGE</span>
            </h2>
            <div className="divider"></div>
            <p className="heritage-description">
              Founded with a passion for exquisite craftsmanship and timeless elegance, 
              AURVÉN represents the pinnacle of luxury timepiece manufacturing. 
              Our journey began decades ago with master artisans who shared a vision 
              of creating watches that transcend mere functionality to become heirloom pieces.
            </p>
            <p className="heritage-description">
              Every AURVÉN timepiece is meticulously crafted using traditional techniques 
              passed down through generations, combined with cutting-edge innovation. 
              We honor the legacy of Swiss precision while embracing contemporary design 
              philosophy to create horological masterpieces that stand the test of time.
            </p>
            <div className="heritage-stats">
              <div className="stat-item">
                <span className="stat-number">1+</span>
                <span className="stat-label">Years of Excellence</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">5K+</span>
                <span className="stat-label">Masterpieces Crafted</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Swiss Made</span>
              </div>
            </div>
          </div>
          <div className="heritage-image">
            <div className="watch-showcase">
              <div className="watch-circle">
                <div className="watch-face"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Heritage;