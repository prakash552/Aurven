import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">AURVÉN</h1>
        <p className="hero-subtitle">Luxury Timepieces Crafted to Perfection</p>
        <div className="hero-buttons">
          <button className="btn btn-primary"><a href="/collections">EXPLORE COLLECTION</a></button>
          <button className="btn btn-secondary"><a href="/about">DISCOVER MORE</a></button>
        </div>
      </div>
    </section>
  );
};

export default Hero;