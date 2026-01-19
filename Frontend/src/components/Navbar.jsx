import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaShoppingCart, FaUser, FaSearch, FaSignOutAlt } from 'react-icons/fa'; 
// Navigation ke liye Link import karein
import { Link, useNavigate } from 'react-router-dom'; 
import logo from '../assets/logobanner1.png';
import './Navbar.css';

const Navbar = ({ isTransparent = false, onUserIconClick, isProfileOpen }) => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [currentUser, setCurrentUser] = useState(null);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Update cart count when component mounts and when localStorage changes
  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('aurven-cart')) || [];
      const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(totalCount);
    };
    
    updateCartCount();
    
    // Listen for storage events to update cart count when it changes in other tabs/windows
    const handleStorageChange = () => {
      updateCartCount();
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Check user authentication status
  useEffect(() => {
    const checkUserAuth = () => {
      const authenticated = localStorage.getItem('user-authenticated') === 'true';
      const user = JSON.parse(localStorage.getItem('current-user') || 'null');
      
      if (authenticated && user) {
        setCurrentUser(user);
      } else {
        setCurrentUser(null);
      }
    };
    
    checkUserAuth();
    
    // Listen for auth changes
    const handleAuthChange = () => {
      checkUserAuth();
    };
    
    window.addEventListener('storage', handleAuthChange);
    
    return () => {
      window.removeEventListener('storage', handleAuthChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user-authenticated');
    localStorage.removeItem('current-user');
    setCurrentUser(null);
    setIsUserMenuOpen(false);
    navigate('/');
  };

  // Smooth scroll function for About/Contact
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleUserIconClick = () => {
    if (currentUser) {
      setIsUserMenuOpen(!isUserMenuOpen);
    } else {
      // Navigate to user authentication page
      navigate('/user/auth');
    }
  };

  return (
    <header className={`header ${isTransparent ? 'header-transparent' : ''} ${isScrolled ? 'header-scrolled' : '' }`}>
      <div className="header-container">
        {/* Left Side Navigation */}
        <nav className="nav-menu-left desktop-nav">
          <ul>
            <li>
              <Link to="/collections">THE COLLECTIONS</Link>
            </li>
            <li>
              <Link to="/" onClick={() => setTimeout(() => scrollToSection('about'), 100)}>ABOUT US</Link>
            </li>
            <li>
              <Link to="/contact" onClick={() => setTimeout(() => scrollToSection('contact'), 100)}>CONTACT</Link>
            </li>
          </ul>
        </nav>
        
        {/* Mobile Menu */}
        <nav className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
          <ul>
            <li><Link to="/collections" onClick={() => setIsMenuOpen(false)}>THE COLLECTIONS</Link></li>
            <li><Link to="/" onClick={() => { setIsMenuOpen(false); scrollToSection('about'); }}>ABOUT US</Link></li>
            <li><Link to="/contact" onClick={() => { setIsMenuOpen(false);}}>CONTACT</Link></li>
          </ul>
        </nav>

        {/* Logo Center */}
        <div className="logo-centered">
          <Link to="/">
            <img src={logo} alt="AURVÉN" style={{ width: '120px', height: 'auto' }} />
          </Link>
        </div>

        {/* Right Side Icons */}
        <div className="nav-right">
          <div className="header-icons">
            <FaSearch className="icon" onClick={() => setIsSearchOpen(true)} />
            <div className="cart-icon-container" onClick={() => navigate('/cart')} style={{ cursor: 'pointer' }}>
              <FaShoppingCart className="icon" />
              {cartCount > 0 && (
                <span className="cart-count-badge">{cartCount}</span>
              )}
            </div>
            
            {/* User Icon with Dropdown */}
            <div className="user-menu-container">
              <FaUser 
                className={`icon user-icon ${isProfileOpen ? 'active' : ''}`} 
                onClick={handleUserIconClick}
              />
              
              {currentUser && isUserMenuOpen && (
                <div className="user-dropdown">
                  <div className="user-info">
                    <div className="user-avatar">
                      {currentUser.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <div className="user-details">
                      <div className="user-name">{currentUser.name}</div>
                      <div className="user-email">{currentUser.email}</div>
                    </div>
                  </div>
                  
                  <div className="user-menu-items">
                    <div 
                      className="menu-item" 
                      onClick={() => {
                        navigate('/profile');
                        setIsUserMenuOpen(false);
                      }}
                    >
                      <FaUser /> My Profile
                    </div>
                    <div 
                      className="menu-item" 
                      onClick={() => {
                        navigate('/orders');
                        setIsUserMenuOpen(false);
                      }}
                    >
                      <FaShoppingCart /> My Orders
                    </div>
                    <div 
                      className="menu-item logout-item" 
                      onClick={handleLogout}
                    >
                      <FaSignOutAlt /> Logout
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
        
        {/* Search Popup Logic stays same */}
        {isSearchOpen && (
          <div className="search-popup-overlay" onClick={() => setIsSearchOpen(false)}>
            <div className="search-popup" onClick={(e) => e.stopPropagation()}>
              <div className="search-header">
                <input type="text" placeholder="Search..." className="search-input" autoFocus />
                <button onClick={() => setIsSearchOpen(false) }><FaTimes /></button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;