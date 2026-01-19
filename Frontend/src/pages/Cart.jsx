import React, { useState, useEffect } from 'react';
import { FaTrash, FaPlus, FaMinus, FaShoppingCart, FaArrowLeft, FaCheck } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import './Cart.css';

const Cart = () => {
  // Direct load from localStorage to prevent empty-state overwrite
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('aurven-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  
  const [isUpdating, setIsUpdating] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  // Sync state with localStorage whenever cartItems change
  useEffect(() => {
    localStorage.setItem('aurven-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Handle cross-tab or external changes
  useEffect(() => {
    const handleStorage = () => {
      const updated = localStorage.getItem('aurven-cart');
      if (updated) setCartItems(JSON.parse(updated));
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 0 ? 250 : 0; // Shipping cost in rupees
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) return removeFromCart(id);
    setIsUpdating(true);
    setTimeout(() => {
      setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity: newQuantity } : item));
      setIsUpdating(false);
    }, 300);
  };

  const removeFromCart = (id) => {
    setIsUpdating(true);
    setTimeout(() => {
      setCartItems(prev => prev.filter(item => item.id !== id));
      setIsUpdating(false);
    }, 300);
  };

  const handleCheckout = () => {
    setShowConfirmation(true);
    setTimeout(() => {
      setShowConfirmation(false);
      setCartItems([]); // Clear state, useEffect will clear localStorage
    }, 3000);
  };

  return (
    <div className="cart-page">
      <Navbar />
      <div className="cart-container">
        <div className="cart-header">
          <h1 className="cart-title"><FaShoppingCart className="cart-icon" /> YOUR CART</h1>
          <p className="cart-subtitle">{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart</p>
        </div>

        {showConfirmation && (
          <div className="checkout-confirmation">
            <FaCheck className="confirmation-icon" />
            <h3>ORDER CONFIRMED!</h3>
            <p>Your luxury timepieces are on their way.</p>
          </div>
        )}

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your Cart is Empty</h2>
            <button onClick={() => window.history.back()} className="continue-shopping-btn">
              <FaArrowLeft /> CONTINUE SHOPPING
            </button>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-items">
              {cartItems.map((item, index) => (
                <div key={item.id} className="cart-item" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="item-image"><div className="image-placeholder">{item.image}</div></div>
                  <div className="item-details">
                    <h3 className="item-name">{item.name}</h3>
                    <p className="item-collection">{item.collection}</p>
                    <div className="item-price">₹{item.price.toLocaleString()}</div>
                  </div>
                  <div className="item-controls">
                    <div className="quantity-control">
                      <button className="quantity-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={isUpdating}><FaMinus /></button>
                      <span className="quantity">{item.quantity}</span>
                      <button className="quantity-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)} disabled={isUpdating}><FaPlus /></button>
                    </div>
                    <div className="item-total">₹{(item.price * item.quantity).toLocaleString()}</div>
                  </div>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)} disabled={isUpdating}><FaTrash /></button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h3 className="summary-title">ORDER SUMMARY</h3>
              <div className="summary-details">
                <div className="summary-row"><span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span></div>
                <div className="summary-row"><span>Shipping</span><span>₹{shipping.toLocaleString()}</span></div>
                <div className="summary-row"><span>Tax</span><span>₹{tax.toLocaleString()}</span></div>
                <div className="summary-divider"></div>
                <div className="summary-row total-row"><span>Total</span><span className="total-amount">₹{total.toLocaleString()}</span></div>
              </div>
              <button className="checkout-btn" onClick={handleCheckout} disabled={isUpdating}>PROCEED TO CHECKOUT</button>
              <button className="clear-cart-btn" onClick={() => setCartItems([])} disabled={isUpdating}>CLEAR CART</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
