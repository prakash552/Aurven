// Mock API Service for Admin Panel
// This simulates real API calls with mock data and delays

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock data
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
  { id: 3, orderId: "ORD1003", customerName: "Mike Wilson", productId: 5, productName: "Minimalist Luxe", quantity: 1, totalAmount: 6800, status: "shipped", createdAt: new Date(Date.now() - 259200000).toISOString() },
  { id: 4, orderId: "ORD1004", customerName: "Sarah Davis", productId: 2, productName: "Platinum Elite", quantity: 1, totalAmount: 18900, status: "pending", createdAt: new Date(Date.now() - 345600000).toISOString() },
  { id: 5, orderId: "ORD1005", customerName: "Tom Anderson", productId: 4, productName: "Diamond Diver", quantity: 1, totalAmount: 25000, status: "delivered", createdAt: new Date(Date.now() - 432000000).toISOString() }
];

// Product API functions
export const productAPI = {
  getAll: async () => {
    await delay(500);
    return Promise.resolve([...mockProducts]);
  },

  getById: async (id) => {
    await delay(300);
    const product = mockProducts.find(p => p.id === parseInt(id));
    return Promise.resolve(product);
  },

  create: async (productData) => {
    await delay(800);
    const newProduct = {
      ...productData,
      id: Math.max(...mockProducts.map(p => p.id), 0) + 1,
      createdAt: new Date().toISOString()
    };
    mockProducts.push(newProduct);
    return Promise.resolve(newProduct);
  },

  update: async (id, productData) => {
    await delay(600);
    const index = mockProducts.findIndex(p => p.id === parseInt(id));
    if (index !== -1) {
      mockProducts[index] = { ...mockProducts[index], ...productData };
      return Promise.resolve(mockProducts[index]);
    }
    throw new Error('Product not found');
  },

  delete: async (id) => {
    await delay(600);
    const index = mockProducts.findIndex(p => p.id === parseInt(id));
    if (index !== -1) {
      const deletedProduct = mockProducts.splice(index, 1)[0];
      return Promise.resolve(deletedProduct);
    }
    throw new Error('Product not found');
  }
};

// User API functions
export const userAPI = {
  getAll: async () => {
    await delay(500);
    return Promise.resolve([...mockUsers]);
  },

  getById: async (id) => {
    await delay(300);
    const user = mockUsers.find(u => u.id === parseInt(id));
    return Promise.resolve(user);
  },

  create: async (userData) => {
    await delay(800);
    const newUser = {
      ...userData,
      id: Math.max(...mockUsers.map(u => u.id), 0) + 1,
      createdAt: new Date().toISOString()
    };
    mockUsers.push(newUser);
    return Promise.resolve(newUser);
  },

  update: async (id, userData) => {
    await delay(600);
    const index = mockUsers.findIndex(u => u.id === parseInt(id));
    if (index !== -1) {
      mockUsers[index] = { ...mockUsers[index], ...userData };
      return Promise.resolve(mockUsers[index]);
    }
    throw new Error('User not found');
  },

  delete: async (id) => {
    await delay(600);
    const index = mockUsers.findIndex(u => u.id === parseInt(id));
    if (index !== -1) {
      const deletedUser = mockUsers.splice(index, 1)[0];
      return Promise.resolve(deletedUser);
    }
    throw new Error('User not found');
  }
};

// Order API functions
export const orderAPI = {
  getAll: async () => {
    await delay(500);
    return Promise.resolve([...mockOrders]);
  },

  getById: async (id) => {
    await delay(300);
    const order = mockOrders.find(o => o.id === parseInt(id));
    return Promise.resolve(order);
  },

  create: async (orderData) => {
    await delay(800);
    const newOrder = {
      ...orderData,
      id: Math.max(...mockOrders.map(o => o.id), 0) + 1,
      orderId: `ORD${1000 + mockOrders.length + 1}`,
      createdAt: new Date().toISOString()
    };
    mockOrders.push(newOrder);
    return Promise.resolve(newOrder);
  },

  update: async (id, orderData) => {
    await delay(600);
    const index = mockOrders.findIndex(o => o.id === parseInt(id));
    if (index !== -1) {
      mockOrders[index] = { ...mockOrders[index], ...orderData };
      return Promise.resolve(mockOrders[index]);
    }
    throw new Error('Order not found');
  }
};

// Stats API functions
export const statsAPI = {
  getStats: async () => {
    await delay(400);
    const totalProducts = mockProducts.length;
    const totalUsers = mockUsers.length;
    const totalStock = mockProducts.reduce((sum, product) => sum + product.stock, 0);
    const lowStockProducts = mockProducts.filter(p => p.stock < 5).length;
    const totalRevenue = mockOrders.reduce((sum, order) => sum + order.totalAmount, 0);
    const pendingOrders = mockOrders.filter(o => o.status === 'pending').length;
    
    return Promise.resolve({
      totalProducts,
      totalUsers,
      totalStock,
      lowStockProducts,
      totalRevenue,
      pendingOrders
    });
  }
};