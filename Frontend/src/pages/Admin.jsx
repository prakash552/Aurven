import React, { useState, useEffect } from 'react';
import { FaHome, FaShoppingBag, FaUser, FaCog, FaSignOutAlt, FaEdit, FaTrash, FaPlus, FaSearch, FaSave, FaTimes, FaSpinner, FaChartLine, FaBell, FaFilter, FaDownload, FaUpload, FaSync, FaEye, FaCalendar, FaTag, FaDollarSign, FaBox, FaTruck, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { productAPI, userAPI, orderAPI, statsAPI } from '../services/api';
import './Admin.css';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalUsers: 0,
    totalStock: 0,
    lowStockProducts: 0,
    totalRevenue: 0,
    pendingOrders: 0
  });
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  const [newProduct, setNewProduct] = useState({ 
    name: '', 
    price: '', 
    image: '', 
    description: '', 
    rating: 5, 
    collection: '', 
    stock: 0,
    sku: '',
    brand: '',
    category: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [productFilters, setProductFilters] = useState({
    collection: '',
    minPrice: '',
    maxPrice: '',
    minStock: '',
    maxStock: ''
  });

  // Fetch initial data
  useEffect(() => {
    fetchData();
  }, []);

  // Filter products based on search term and filters
  useEffect(() => {
    let filtered = [...products];
    
    // Apply search filter
    if (searchTerm.trim() !== '') {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.collection.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.sku?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply additional filters
    if (productFilters.collection) {
      filtered = filtered.filter(product => product.collection === productFilters.collection);
    }
    
    if (productFilters.minPrice) {
      filtered = filtered.filter(product => product.price >= parseFloat(productFilters.minPrice));
    }
    
    if (productFilters.maxPrice) {
      filtered = filtered.filter(product => product.price <= parseFloat(productFilters.maxPrice));
    }
    
    if (productFilters.minStock) {
      filtered = filtered.filter(product => product.stock >= parseInt(productFilters.minStock));
    }
    
    if (productFilters.maxStock) {
      filtered = filtered.filter(product => product.stock <= parseInt(productFilters.maxStock));
    }
    
    setFilteredProducts(filtered);
  }, [searchTerm, products, productFilters]);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fetch all data concurrently
      const [productsData, usersData, ordersData, statsData] = await Promise.all([
        productAPI.getAll(),
        userAPI.getAll(),
        orderAPI.getAll(),
        statsAPI.getStats()
      ]);
      
      setProducts(productsData);
      setUsers(usersData);
      setOrders(ordersData);
      setStats(statsData);
      setFilteredProducts(productsData);
      
      // Generate notifications
      generateNotifications(productsData, ordersData);
    } catch (error) {
      console.error('Error fetching data:', error);
      // Generate mock data if API fails
      generateMockData();
    } finally {
      setLoading(false);
    }
  };

  const generateMockData = () => {
    const mockProducts = [
      { id: 1, name: "Royal Chronograph", price: 12500, image: "⌚", description: "Handcrafted Swiss movement with 18k rose gold casing", rating: 5, collection: "Royal Series", stock: 10, sku: "RC001", brand: "Aurven", category: "Luxury", createdAt: new Date().toISOString() },
      { id: 2, name: "Platinum Elite", price: 18900, image: "⏱️", description: "Limited edition platinum timepiece with diamond bezel", rating: 5, collection: "Elite Collection", stock: 5, sku: "PE001", brand: "Aurven", category: "Premium", createdAt: new Date().toISOString() },
      { id: 3, name: "Heritage Automatic", price: 8200, image: "🕰️", description: "Vintage-inspired automatic movement with leather strap", rating: 4, collection: "Heritage Line", stock: 8, sku: "HA001", brand: "Aurven", category: "Classic", createdAt: new Date().toISOString() },
      { id: 4, name: "Diamond Diver", price: 25000, image: "🌊", description: "Professional diving watch with 1000m water resistance", rating: 5, collection: "Diver Series", stock: 3, sku: "DD001", brand: "Aurven", category: "Sports", createdAt: new Date().toISOString() },
      { id: 5, name: "Minimalist Luxe", price: 6800, image: "✨", description: "Ultra-thin design with minimalist dial and sapphire crystal", rating: 4, collection: "Minimalist Collection", stock: 12, sku: "ML001", brand: "Aurven", category: "Modern", createdAt: new Date().toISOString() },
      { id: 6, name: "Grand Tourbillon", price: 32500, image: "💫", description: "Complicated tourbillon mechanism with hand-painted dial", rating: 5, collection: "Grand Complications", stock: 2, sku: "GT001", brand: "Aurven", category: "Haute Horlogerie", createdAt: new Date().toISOString() }
    ];
    
    const mockUsers = [
      { id: 1, name: "John Doe", email: "john@example.com", role: "customer", status: "active", createdAt: new Date().toISOString() },
      { id: 2, name: "Jane Smith", email: "jane@example.com", role: "customer", status: "active", createdAt: new Date().toISOString() },
      { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "admin", status: "active", createdAt: new Date().toISOString() }
    ];
    
    const mockOrders = [
      { id: 1, orderId: "ORD1001", customerName: "John Doe", productId: 1, productName: "Royal Chronograph", quantity: 1, totalAmount: 12500, status: "delivered", createdAt: new Date(Date.now() - 86400000).toISOString() },
      { id: 2, orderId: "ORD1002", customerName: "Jane Smith", productId: 3, productName: "Heritage Automatic", quantity: 2, totalAmount: 16400, status: "processing", createdAt: new Date(Date.now() - 172800000).toISOString() },
      { id: 3, orderId: "ORD1003", customerName: "Mike Wilson", productId: 5, productName: "Minimalist Luxe", quantity: 1, totalAmount: 6800, status: "shipped", createdAt: new Date(Date.now() - 259200000).toISOString() }
    ];
    
    setProducts(mockProducts);
    setUsers(mockUsers);
    setOrders(mockOrders);
    setFilteredProducts(mockProducts);
    setStats({
      totalProducts: mockProducts.length,
      totalUsers: mockUsers.length,
      totalStock: mockProducts.reduce((sum, p) => sum + p.stock, 0),
      lowStockProducts: mockProducts.filter(p => p.stock < 5).length,
      totalRevenue: mockOrders.reduce((sum, o) => sum + o.totalAmount, 0),
      pendingOrders: mockOrders.filter(o => o.status === 'pending').length
    });
  };

  const generateNotifications = (productsData, ordersData) => {
    const newNotifications = [];
    
    // Low stock notifications
    productsData.forEach(product => {
      if (product.stock < 5) {
        newNotifications.push({
          id: `low-stock-${product.id}`,
          type: 'warning',
          message: `Low stock alert: ${product.name} (${product.stock} remaining)`,
          timestamp: new Date().toISOString()
        });
      }
    });
    
    // New order notifications
    const recentOrders = ordersData.filter(order => 
      new Date(order.createdAt) > new Date(Date.now() - 86400000) // Last 24 hours
    );
    
    recentOrders.forEach(order => {
      newNotifications.push({
        id: `new-order-${order.id}`,
        type: 'info',
        message: `New order received: #${order.orderId} - ${order.customerName}`,
        timestamp: order.createdAt
      });
    });
    
    setNotifications(newNotifications);
  };

  const handleAddProduct = async () => {
    if (newProduct.name && newProduct.price && newProduct.collection) {
      try {
        setLoading(true);
        const productData = {
          ...newProduct,
          price: parseFloat(newProduct.price),
          stock: parseInt(newProduct.stock) || 0,
          rating: parseInt(newProduct.rating) || 5
        };
        
        // In a real app, this would call the API
        const newProductData = {
          ...productData,
          id: Math.max(...products.map(p => p.id), 0) + 1,
          createdAt: new Date().toISOString()
        };
        
        setProducts([...products, newProductData]);
        setNewProduct({ 
          name: '', 
          price: '', 
          image: '', 
          description: '', 
          rating: 5, 
          collection: '', 
          stock: 0,
          sku: '',
          brand: '',
          category: ''
        });
        
        // Add success notification
        setNotifications(prev => [...prev, {
          id: `product-added-${Date.now()}`,
          type: 'success',
          message: `Product "${newProductData.name}" added successfully`,
          timestamp: new Date().toISOString()
        }]);
      } catch (error) {
        console.error('Error adding product:', error);
        setNotifications(prev => [...prev, {
          id: `product-error-${Date.now()}`,
          type: 'error',
          message: 'Failed to add product',
          timestamp: new Date().toISOString()
        }]);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleUpdateProduct = async () => {
    if (editingProduct) {
      try {
        setLoading(true);
        // In a real app, this would call the API
        const updatedProducts = products.map(p => 
          p.id === editingProduct.id ? { ...p, ...editingProduct } : p
        );
        setProducts(updatedProducts);
        setEditingProduct(null);
        
        setNotifications(prev => [...prev, {
          id: `product-updated-${Date.now()}`,
          type: 'success',
          message: `Product "${editingProduct.name}" updated successfully`,
          timestamp: new Date().toISOString()
        }]);
      } catch (error) {
        console.error('Error updating product:', error);
        setNotifications(prev => [...prev, {
          id: `product-update-error-${Date.now()}`,
          type: 'error',
          message: 'Failed to update product',
          timestamp: new Date().toISOString()
        }]);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        setLoading(true);
        // In a real app, this would call the API
        const productToDelete = products.find(p => p.id === id);
        const updatedProducts = products.filter(p => p.id !== id);
        setProducts(updatedProducts);
        
        setNotifications(prev => [...prev, {
          id: `product-deleted-${Date.now()}`,
          type: 'success',
          message: `Product "${productToDelete.name}" deleted successfully`,
          timestamp: new Date().toISOString()
        }]);
      } catch (error) {
        console.error('Error deleting product:', error);
        setNotifications(prev => [...prev, {
          id: `product-delete-error-${Date.now()}`,
          type: 'error',
          message: 'Failed to delete product',
          timestamp: new Date().toISOString()
        }]);
      } finally {
        setLoading(false);
      }
    }
  };

  const exportData = (dataType) => {
    let data, filename;
    
    switch(dataType) {
      case 'products':
        data = products;
        filename = 'products-export.json';
        break;
      case 'users':
        data = users;
        filename = 'users-export.json';
        break;
      case 'orders':
        data = orders;
        filename = 'orders-export.json';
        break;
      default:
        return;
    }
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    setNotifications(prev => [...prev, {
      id: `export-success-${Date.now()}`,
      type: 'success',
      message: `${dataType.charAt(0).toUpperCase() + dataType.slice(1)} data exported successfully`,
      timestamp: new Date().toISOString()
    }]);
  };

  const startEditing = (product) => {
    setEditingProduct({ ...product });
  };

  const cancelEditing = () => {
    setEditingProduct(null);
  };

  const updateEditingProduct = (field, value) => {
    setEditingProduct(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateNewProduct = (field, value) => {
    setNewProduct(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateFilters = (field, value) => {
    setProductFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const clearFilters = () => {
    setProductFilters({
      collection: '',
      minPrice: '',
      maxPrice: '',
      minStock: '',
      maxStock: ''
    });
    setSearchTerm('');
  };

  const getTotalProducts = () => stats.totalProducts || products.length;
  const getTotalStock = () => products.reduce((sum, product) => sum + product.stock, 0);
  const getLowStockProducts = () => stats.lowStockProducts || products.filter(product => product.stock < 5).length;
  const getTotalRevenue = () => stats.totalRevenue || orders.reduce((sum, order) => sum + order.totalAmount, 0);
  const getPendingOrders = () => stats.pendingOrders || orders.filter(order => order.status === 'pending').length;

  if (loading && activeTab === 'dashboard') {
    return (
      <div className="admin-loading">
        <div className="loading-spinner">
          <FaSpinner className="spinner-icon" />
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="admin-logo">
          <h2>Admin Panel</h2>
          {notifications.length > 0 && (
            <div className="notification-badge">
              <FaBell /> {notifications.length}
            </div>
          )}
        </div>
        <nav className="admin-nav">
          <button 
            className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <FaHome /> Dashboard
          </button>
          <button 
            className={`nav-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            <FaShoppingBag /> Products
          </button>
          <button 
            className={`nav-btn ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            <FaUser /> Users
          </button>
          <button 
            className={`nav-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            <FaShoppingBag /> Orders
          </button>
          <button 
            className={`nav-btn ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <FaChartLine /> Analytics
          </button>
          <button 
            className={`nav-btn ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <FaCog /> Settings
          </button>
          <button className="nav-btn logout-btn" onClick={() => window.location.href = '/admin/logout'}>
            <FaSignOutAlt /> Logout
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <header className="admin-header">
          <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
          <div className="header-actions">
            {loading && <FaSpinner className="loading-icon" />}
            <button className="refresh-btn" onClick={fetchData}>
              <FaSync /> Refresh
            </button>
          </div>
        </header>

        {/* Notifications */}
        {notifications.length > 0 && (
          <div className="notifications-panel">
            <h3><FaBell /> Notifications ({notifications.length})</h3>
            <div className="notifications-list">
              {notifications.slice(0, 3).map(notification => (
                <div key={notification.id} className={`notification-item ${notification.type}`}>
                  {notification.type === 'warning' && <FaExclamationTriangle />}
                  {notification.type === 'success' && <FaCheckCircle />}
                  {notification.type === 'info' && <FaInfoCircle />}
                  <span>{notification.message}</span>
                  <small>{new Date(notification.timestamp).toLocaleTimeString()}</small>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="dashboard-content">
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">
                  <FaShoppingBag />
                </div>
                <div className="stat-info">
                  <h3>{getTotalProducts()}</h3>
                  <p>Total Products</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">
                  <FaUser />
                </div>
                <div className="stat-info">
                  <h3>{stats.totalUsers || users.length}</h3>
                  <p>Total Users</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">
                  <FaDollarSign />
                </div>
                <div className="stat-info">
                  <h3>₹{getTotalRevenue().toLocaleString()}</h3>
                  <p>Total Revenue</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">
                  <FaBox />
                </div>
                <div className="stat-info">
                  <h3>{getPendingOrders()}</h3>
                  <p>Pending Orders</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">
                  <FaShoppingBag />
                </div>
                <div className="stat-info">
                  <h3>{getTotalStock()}</h3>
                  <p>Total Stock</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">
                  <FaExclamationTriangle />
                </div>
                <div className="stat-info">
                  <h3>{getLowStockProducts()}</h3>
                  <p>Low Stock Items</p>
                </div>
              </div>
            </div>

            <div className="dashboard-charts">
              <div className="chart-card">
                <h3>Sales Overview</h3>
                <div className="chart-placeholder">
                  <FaChartLine className="chart-icon" />
                  <p>Sales chart visualization would appear here</p>
                </div>
              </div>
              <div className="chart-card">
                <h3>Inventory Status</h3>
                <div className="inventory-chart">
                  {products.slice(0, 5).map(product => (
                    <div key={product.id} className="inventory-item">
                      <span>{product.name}</span>
                      <div className="progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${Math.min(product.stock * 10, 100)}%` }}
                        ></div>
                      </div>
                      <span>{product.stock}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="recent-activity">
              <h3>Recent Orders</h3>
              <div className="activity-list">
                {(orders || []).slice(0, 5).map((order, index) => (
                  <div key={index} className="activity-item">
                    <div className="order-info">
                      <p>Order #{order.orderId} - {order.customerName}</p>
                      <p className="order-product">{order.productName} × {order.quantity}</p>
                    </div>
                    <div className="order-meta">
                      <span className={`status-${order.status}`}>{order.status}</span>
                      <span>₹{order.totalAmount.toLocaleString()}</span>
                      <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="products-content">
            <div className="products-header">
              <h2>Manage Products</h2>
              <div className="header-controls">
                <div className="search-bar">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <FaSearch />
                </div>
                <div className="action-buttons">
                  <button className="btn-secondary" onClick={() => exportData('products')}>
                    <FaDownload /> Export
                  </button>
                  <button className="btn-secondary">
                    <FaUpload /> Import
                  </button>
                </div>
              </div>
            </div>

            {/* Advanced Filters */}
            <div className="filters-section">
              <h3><FaFilter /> Filters</h3>
              <div className="filters-grid">
                <select
                  value={productFilters.collection}
                  onChange={(e) => updateFilters('collection', e.target.value)}
                >
                  <option value="">All Collections</option>
                  <option value="Royal Series">Royal Series</option>
                  <option value="Elite Collection">Elite Collection</option>
                  <option value="Heritage Line">Heritage Line</option>
                  <option value="Diver Series">Diver Series</option>
                  <option value="Minimalist Collection">Minimalist Collection</option>
                  <option value="Grand Complications">Grand Complications</option>
                </select>
                <input
                  type="number"
                  placeholder="Min Price"
                  value={productFilters.minPrice}
                  onChange={(e) => updateFilters('minPrice', e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Max Price"
                  value={productFilters.maxPrice}
                  onChange={(e) => updateFilters('maxPrice', e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Min Stock"
                  value={productFilters.minStock}
                  onChange={(e) => updateFilters('minStock', e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Max Stock"
                  value={productFilters.maxStock}
                  onChange={(e) => updateFilters('maxStock', e.target.value)}
                />
                <button className="btn-clear" onClick={clearFilters}>
                  <FaTimes /> Clear Filters
                </button>
              </div>
            </div>

            {/* Add New Product Form */}
            <div className="add-product-form">
              <h3><FaPlus /> Add New Product</h3>
              <div className="form-grid">
                <input
                  type="text"
                  placeholder="Product Name *"
                  value={newProduct.name}
                  onChange={(e) => updateNewProduct('name', e.target.value)}
                />
                <input
                  type="text"
                  placeholder="SKU"
                  value={newProduct.sku}
                  onChange={(e) => updateNewProduct('sku', e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Price *"
                  value={newProduct.price}
                  onChange={(e) => updateNewProduct('price', e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Brand"
                  value={newProduct.brand}
                  onChange={(e) => updateNewProduct('brand', e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Image Emoji/SVG"
                  value={newProduct.image}
                  onChange={(e) => updateNewProduct('image', e.target.value)}
                />
                <select
                  value={newProduct.category}
                  onChange={(e) => updateNewProduct('category', e.target.value)}
                >
                  <option value="">Select Category</option>
                  <option value="Luxury">Luxury</option>
                  <option value="Premium">Premium</option>
                  <option value="Classic">Classic</option>
                  <option value="Sports">Sports</option>
                  <option value="Modern">Modern</option>
                  <option value="Haute Horlogerie">Haute Horlogerie</option>
                </select>
                <select
                  value={newProduct.collection}
                  onChange={(e) => updateNewProduct('collection', e.target.value)}
                >
                  <option value="">Select Collection *</option>
                  <option value="Royal Series">Royal Series</option>
                  <option value="Elite Collection">Elite Collection</option>
                  <option value="Heritage Line">Heritage Line</option>
                  <option value="Diver Series">Diver Series</option>
                  <option value="Minimalist Collection">Minimalist Collection</option>
                  <option value="Grand Complications">Grand Complications</option>
                </select>
                <input
                  type="number"
                  placeholder="Stock Quantity"
                  value={newProduct.stock}
                  onChange={(e) => updateNewProduct('stock', e.target.value)}
                />
                <input
                  type="number"
                  min="1"
                  max="5"
                  placeholder="Rating (1-5)"
                  value={newProduct.rating}
                  onChange={(e) => updateNewProduct('rating', e.target.value)}
                />
                <textarea
                  placeholder="Description"
                  value={newProduct.description}
                  onChange={(e) => updateNewProduct('description', e.target.value)}
                ></textarea>
                <button className="btn-primary" onClick={handleAddProduct} disabled={!newProduct.name || !newProduct.price || !newProduct.collection}>
                  <FaPlus /> Add Product
                </button>
              </div>
            </div>

            {/* Products Table */}
            <div className="products-table">
              <div className="table-header">
                <h3>Product Inventory ({filteredProducts.length} items)</h3>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Product</th>
                    <th>Collection</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>SKU</th>
                    <th>Rating</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((product) => (
                    <tr key={product.id}>
                      <td>{product.id}</td>
                      <td>
                        <div className="product-info">
                          <span className="product-image">{product.image}</span>
                          <div className="product-details">
                            <span className="product-name">{product.name}</span>
                            <span className="product-brand">{product.brand}</span>
                          </div>
                        </div>
                      </td>
                      <td>{product.collection}</td>
                      <td>{product.category}</td>
                      <td>₹{product.price.toLocaleString()}</td>
                      <td>
                        <span className={`stock-status ${product.stock < 5 ? 'low-stock' : ''}`}>
                          {product.stock}
                        </span>
                      </td>
                      <td>{product.sku || '-'}</td>
                      <td>
                        <div className="rating-display">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className={`star ${i < product.rating ? 'filled' : ''}`}>★</span>
                          ))}
                        </div>
                      </td>
                      <td className="actions-cell">
                        <button className="btn-view" title="View">
                          <FaEye />
                        </button>
                        <button 
                          className="btn-edit" 
                          onClick={() => startEditing(product)}
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button 
                          className="btn-delete" 
                          onClick={() => handleDeleteProduct(product.id)}
                          title="Delete"
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Edit Product Modal */}
            {editingProduct && (
              <div className="modal-overlay">
                <div className="modal-content">
                  <div className="modal-header">
                    <h3>Edit Product</h3>
                    <button className="close-btn" onClick={cancelEditing}>
                      <FaTimes />
                    </button>
                  </div>
                  <div className="form-grid">
                    <input
                      type="text"
                      placeholder="Product Name"
                      value={editingProduct.name}
                      onChange={(e) => updateEditingProduct('name', e.target.value)}
                    />
                    <input
                      type="text"
                      placeholder="SKU"
                      value={editingProduct.sku || ''}
                      onChange={(e) => updateEditingProduct('sku', e.target.value)}
                    />
                    <input
                      type="number"
                      placeholder="Price"
                      value={editingProduct.price}
                      onChange={(e) => updateEditingProduct('price', e.target.value)}
                    />
                    <input
                      type="text"
                      placeholder="Brand"
                      value={editingProduct.brand || ''}
                      onChange={(e) => updateEditingProduct('brand', e.target.value)}
                    />
                    <input
                      type="text"
                      placeholder="Image Emoji/SVG"
                      value={editingProduct.image}
                      onChange={(e) => updateEditingProduct('image', e.target.value)}
                    />
                    <select
                      value={editingProduct.category || ''}
                      onChange={(e) => updateEditingProduct('category', e.target.value)}
                    >
                      <option value="">Select Category</option>
                      <option value="Luxury">Luxury</option>
                      <option value="Premium">Premium</option>
                      <option value="Classic">Classic</option>
                      <option value="Sports">Sports</option>
                      <option value="Modern">Modern</option>
                      <option value="Haute Horlogerie">Haute Horlogerie</option>
                    </select>
                    <select
                      value={editingProduct.collection}
                      onChange={(e) => updateEditingProduct('collection', e.target.value)}
                    >
                      <option value="">Select Collection</option>
                      <option value="Royal Series">Royal Series</option>
                      <option value="Elite Collection">Elite Collection</option>
                      <option value="Heritage Line">Heritage Line</option>
                      <option value="Diver Series">Diver Series</option>
                      <option value="Minimalist Collection">Minimalist Collection</option>
                      <option value="Grand Complications">Grand Complications</option>
                    </select>
                    <input
                      type="number"
                      placeholder="Stock Quantity"
                      value={editingProduct.stock}
                      onChange={(e) => updateEditingProduct('stock', e.target.value)}
                    />
                    <input
                      type="number"
                      min="1"
                      max="5"
                      placeholder="Rating (1-5)"
                      value={editingProduct.rating}
                      onChange={(e) => updateEditingProduct('rating', e.target.value)}
                    />
                    <textarea
                      placeholder="Description"
                      value={editingProduct.description || ''}
                      onChange={(e) => updateEditingProduct('description', e.target.value)}
                    ></textarea>
                    <div className="modal-actions">
                      <button className="btn-save" onClick={handleUpdateProduct}>
                        <FaSave /> Save Changes
                      </button>
                      <button className="btn-cancel" onClick={cancelEditing}>
                        <FaTimes /> Cancel
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="users-content">
            <div className="users-header">
              <h2>Manage Users</h2>
              <div className="header-controls">
                <div className="search-bar">
                  <input type="text" placeholder="Search users..." />
                  <FaSearch />
                </div>
                <button className="btn-secondary" onClick={() => exportData('users')}>
                  <FaDownload /> Export Users
                </button>
              </div>
            </div>
            <div className="users-table">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>User</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Join Date</th>
                    <th>Last Active</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>
                        <div className="user-info">
                          <div className="user-avatar">
                            {user.name.charAt(0).toUpperCase()}
                          </div>
                          <span>{user.name}</span>
                        </div>
                      </td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`role-badge ${user.role}`}>
                          {user.role}
                        </span>
                      </td>
                      <td>
                        <span className={`status-${user.status}`}>
                          {user.status}
                        </span>
                      </td>
                      <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                      <td>{new Date().toLocaleDateString()}</td>
                      <td>
                        <button className="btn-view"><FaEye /></button>
                        <button className="btn-edit"><FaEdit /></button>
                        <button className="btn-delete"><FaTrash /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="orders-content">
            <div className="orders-header">
              <h2>Manage Orders</h2>
              <div className="header-controls">
                <div className="date-filters">
                  <input 
                    type="date" 
                    value={dateRange.start}
                    onChange={(e) => setDateRange(prev => ({...prev, start: e.target.value}))}
                  />
                  <span>to</span>
                  <input 
                    type="date" 
                    value={dateRange.end}
                    onChange={(e) => setDateRange(prev => ({...prev, end: e.target.value}))}
                  />
                </div>
                <button className="btn-secondary" onClick={() => exportData('orders')}>
                  <FaDownload /> Export Orders
                </button>
              </div>
            </div>
            <div className="orders-table">
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Product</th>
                    <th>Amount</th>
                    <th>Quantity</th>
                    <th>Status</th>
                    <th>Order Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order.id}>
                      <td><strong>#{order.orderId}</strong></td>
                      <td>
                        <div className="customer-info">
                          <FaUser className="customer-icon" />
                          <span>{order.customerName}</span>
                        </div>
                      </td>
                      <td>{order.productName}</td>
                      <td><strong>₹{order.totalAmount.toLocaleString()}</strong></td>
                      <td>{order.quantity}</td>
                      <td>
                        <span className={`status-badge ${order.status}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td>
                        <button className="btn-view"><FaEye /></button>
                        <button className="btn-edit"><FaEdit /></button>
                        <button className="btn-delete"><FaTrash /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="analytics-content">
            <h2>Business Analytics</h2>
            
            <div className="analytics-grid">
              <div className="analytics-card">
                <h3><FaChartLine /> Sales Performance</h3>
                <div className="analytics-chart">
                  <div className="chart-placeholder-large">
                    <FaChartLine className="big-chart-icon" />
                    <p>Sales trend chart would appear here</p>
                  </div>
                </div>
              </div>
              
              <div className="analytics-card">
                <h3><FaShoppingBag /> Top Selling Products</h3>
                <div className="top-products">
                  {products.slice(0, 5).map((product, index) => (
                    <div key={product.id} className="product-ranking">
                      <span className="rank">#{index + 1}</span>
                      <span className="product-name">{product.name}</span>
                      <span className="sales-count">{Math.floor(Math.random() * 50) + 10} sold</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="analytics-card">
                <h3><FaUser /> Customer Insights</h3>
                <div className="customer-stats">
                  <div className="stat-item">
                    <span className="stat-label">Total Customers</span>
                    <span className="stat-value">{users.length}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Avg. Order Value</span>
                    <span className="stat-value">₹{Math.round(getTotalRevenue() / orders.length).toLocaleString()}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Repeat Customers</span>
                    <span className="stat-value">68%</span>
                  </div>
                </div>
              </div>
              
              <div className="analytics-card">
                <h3><FaCalendar /> Monthly Overview</h3>
                <div className="monthly-stats">
                  <div className="month-stat">
                    <span>This Month</span>
                    <span className="amount">₹{Math.round(getTotalRevenue() * 0.15).toLocaleString()}</span>
                  </div>
                  <div className="month-stat">
                    <span>Last Month</span>
                    <span className="amount">₹{Math.round(getTotalRevenue() * 0.12).toLocaleString()}</span>
                  </div>
                  <div className="growth-indicator positive">
                    <span>+25%</span>
                    <small>vs last month</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="settings-content">
            <h2>System Settings</h2>
            <div className="settings-grid">
              <div className="settings-section">
                <h3><FaCog /> General Settings</h3>
                <div className="settings-form">
                  <div className="form-group">
                    <label>Store Name</label>
                    <input type="text" defaultValue="Aurven Luxury Watches" />
                  </div>
                  <div className="form-group">
                    <label>Contact Email</label>
                    <input type="email" defaultValue="admin@aurven.com" />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input type="tel" defaultValue="+91 1234567890" />
                  </div>
                  <div className="form-group">
                    <label>Store Address</label>
                    <textarea defaultValue="Luxury Watch Store, Mumbai, India"></textarea>
                  </div>
                </div>
              </div>
              
              <div className="settings-section">
                <h3><FaDollarSign /> Payment Settings</h3>
                <div className="settings-form">
                  <div className="form-group">
                    <label>Currency</label>
                    <select defaultValue="INR">
                      <option value="INR">Indian Rupee (₹)</option>
                      <option value="USD">US Dollar ($)</option>
                      <option value="EUR">Euro (€)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Tax Rate (%)</label>
                    <input type="number" defaultValue="18" />
                  </div>
                  <div className="form-group">
                    <label>Shipping Cost</label>
                    <input type="number" defaultValue="250" />
                  </div>
                </div>
              </div>
              
              <div className="settings-section">
                <h3><FaBell /> Notification Settings</h3>
                <div className="settings-form">
                  <div className="form-group checkbox-group">
                    <label>
                      <input type="checkbox" defaultChecked />
                      Email notifications for new orders
                    </label>
                  </div>
                  <div className="form-group checkbox-group">
                    <label>
                      <input type="checkbox" defaultChecked />
                      Low stock alerts
                    </label>
                  </div>
                  <div className="form-group checkbox-group">
                    <label>
                      <input type="checkbox" />
                      Weekly sales reports
                    </label>
                  </div>
                </div>
              </div>
              
              <div className="settings-section">
                <h3><FaShieldAlt /> Security</h3>
                <div className="settings-form">
                  <div className="form-group">
                    <label>Current Password</label>
                    <input type="password" />
                  </div>
                  <div className="form-group">
                    <label>New Password</label>
                    <input type="password" />
                  </div>
                  <div className="form-group">
                    <label>Confirm New Password</label>
                    <input type="password" />
                  </div>
                  <button className="btn-primary">Update Password</button>
                </div>
              </div>
            </div>
            
            <div className="system-actions">
              <button className="btn-danger">
                <FaTrash /> Clear Cache
              </button>
              <button className="btn-warning">
                <FaSync /> Backup Database
              </button>
              <button className="btn-secondary">
                <FaDownload /> Export Data
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;