import React, { useState } from 'react';
import { FaShoppingCart, FaStar, FaExpand } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Collections.css';

const Collections = () => { 
  const [selectedProduct, setSelectedProduct] = useState(null);

  const watches = [
    { id: 1, name: "Royal Chronograph", price: 12500, image: "⌚", description: "Handcrafted Swiss movement with 18k rose gold casing", rating: 5, collection: "Royal Series" },
    { id: 2, name: "Platinum Elite", price: 18900, image: "⏱️", description: "Limited edition platinum timepiece with diamond bezel", rating: 5, collection: "Elite Collection" },
    { id: 3, name: "Heritage Automatic", price: 8200, image: "🕰️", description: "Vintage-inspired automatic movement with leather strap", rating: 4, collection: "Heritage Line" },
    { id: 4, name: "Diamond Diver", price: 25000, image: "🌊", description: "Professional diving watch with 1000m water resistance", rating: 5, collection: "Diver Series" },
    { id: 5, name: "Minimalist Luxe", price: 6800, image: "✨", description: "Ultra-thin design with minimalist dial and sapphire crystal", rating: 4, collection: "Minimalist Collection" },
    { id: 6, name: "Grand Tourbillon", price: 32500, image: "💫", description: "Complicated tourbillon mechanism with hand-painted dial", rating: 5, collection: "Grand Complications" }
  ];

  const addToCart = (product) => {
    const existingCart = JSON.parse(localStorage.getItem('aurven-cart')) || [];
    const existingItem = existingCart.find(item => item.id === product.id);
    
    let updatedCart;
    if (existingItem) {
      updatedCart = existingCart.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      updatedCart = [...existingCart, { ...product, quantity: 1 }];
    }
    
    localStorage.setItem('aurven-cart', JSON.stringify(updatedCart));
    // Trigger event for other components to update
    window.dispatchEvent(new Event('storage'));
    alert(`${product.name} added to cart!`);
  };

  return (
    <div>
      <Navbar /> 
      <div className="collections-page">
        <div className="collections-header">
          <h1 className="collections-title">OUR COLLECTIONS</h1>
          <p className="collections-subtitle">Exquisite timepieces crafted for the discerning collector</p>
          <div className="divider"></div>
        </div>

        <div className="collections-grid">
          {watches.map((watch, index) => (
            <div key={watch.id} className="watch-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="watch-image">
                <div className="watch-placeholder">{watch.image}</div>
                <div className="watch-overlay">
                  <button className="action-button expand-btn" onClick={() => setSelectedProduct(watch)}>
                    <FaExpand />
                  </button>
                </div>
              </div>
              <div className="watch-info">
                <div className="watch-collection">{watch.collection}</div>
                <h3 className="watch-name">{watch.name}</h3>
                <div className="watch-rating">
                  {[...Array(watch.rating)].map((_, i) => <FaStar key={i} className="star-filled" />)}
                </div>
                <p className="watch-description">{watch.description}</p>
                <div className="watch-price">₹{watch.price.toLocaleString()}</div>
                <button className="add-to-cart-btn" onClick={() => addToCart(watch)}>
                  <FaShoppingCart /> ADD TO CART
                </button>
              </div>
            </div>
          ))}
        </div>

        {selectedProduct && (
          <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
            <div className="product-modal" onClick={(e) => e.stopPropagation()}>
              <button className="close-modal" onClick={() => setSelectedProduct(null)}>×</button>
              <div className="modal-content">
                <div className="modal-image"><div className="modal-watch-placeholder">{selectedProduct.image}</div></div>
                <div className="modal-details">
                  <h2>{selectedProduct.name}</h2>
                  <div className="modal-price">₹{selectedProduct.price.toLocaleString()}</div>
                  <p className="modal-description">{selectedProduct.description}</p>
                  <button className="modal-add-to-cart" onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}>
                    <FaShoppingCart /> ADD TO CART
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Collections;
