import React, { useState, useEffect } from 'react';

const TestCart = () => {
  const [cartData, setCartData] = useState(null);
  const [testItem, setTestItem] = useState({
    id: 999,
    name: "Test Watch",
    price: 5000,
    collection: "Test Collection",
    quantity: 1
  });

  // Load cart on mount
  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    try {
      const savedCart = localStorage.getItem('aurven-cart');
      console.log('Test - Loading cart:', savedCart);
      setCartData(savedCart ? JSON.parse(savedCart) : []);
    } catch (error) {
      console.error('Test - Error loading cart:', error);
      setCartData([]);
    }
  };

  const saveToCart = () => {
    try {
      console.log('Test - Saving item:', testItem);
      localStorage.setItem('aurven-cart', JSON.stringify([testItem]));
      console.log('Test - Item saved successfully');
      loadCart(); // Reload to verify
    } catch (error) {
      console.error('Test - Error saving item:', error);
    }
  };

  const clearCart = () => {
    try {
      localStorage.removeItem('aurven-cart');
      console.log('Test - Cart cleared');
      setCartData([]);
    } catch (error) {
      console.error('Test - Error clearing cart:', error);
    }
  };

  return (
    <div style={{ padding: '20px', border: '2px solid red', margin: '20px', backgroundColor: '#f5f5f5' }}>
      <h2>🔧 Cart Debug Tool</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <h3>Current Cart Data:</h3>
        <pre>{JSON.stringify(cartData, null, 2)}</pre>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>Test Controls:</h3>
        <button 
          onClick={saveToCart}
          style={{ padding: '10px', marginRight: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          Add Test Item to Cart
        </button>
        <button 
          onClick={loadCart}
          style={{ padding: '10px', marginRight: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          Refresh Cart Data
        </button>
        <button 
          onClick={clearCart}
          style={{ padding: '10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          Clear Cart
        </button>
      </div>

      <div>
        <h3>Browser Storage Info:</h3>
        <p>localStorage available: {typeof(Storage) !== "undefined" ? 'Yes' : 'No'}</p>
        <p>Current aurven-cart key exists: {localStorage.getItem('aurven-cart') ? 'Yes' : 'No'}</p>
      </div>
    </div>
  );
};

export default TestCart;