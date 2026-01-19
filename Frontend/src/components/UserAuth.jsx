import React, { useState, useEffect } from 'react';
import UserLogin from '../pages/UserLogin';
import UserRegister from '../pages/UserRegister';
import UserProfile from '../pages/UserProfile';

const UserAuth = ({ onProfileOpen, onProfileClose }) => {
  const [authState, setAuthState] = useState('login'); // login, register, profile
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is already logged in
    const loggedIn = localStorage.getItem('user-authenticated') === 'true';
    const currentUser = localStorage.getItem('current-user');
    
    if (loggedIn && currentUser) {
      setIsAuthenticated(true);
      setAuthState('profile');
      onProfileOpen();
    }
  }, [onProfileOpen]);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setAuthState('profile');
    onProfileOpen();
  };

  const handleRegister = () => {
    setIsAuthenticated(true);
    setAuthState('profile');
    onProfileOpen();
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthState('login');
    onProfileClose();
  };

  const switchToLogin = () => {
    setAuthState('login');
  };

  const switchToRegister = () => {
    setAuthState('register');
  };

  // Render based on current state
  if (authState === 'login') {
    return <UserLogin onLogin={handleLogin} onSwitchToRegister={switchToRegister} />;
  }

  if (authState === 'register') {
    return <UserRegister onRegister={handleRegister} onSwitchToLogin={switchToLogin} />;
  }

  if (authState === 'profile' && isAuthenticated) {
    return <UserProfile onLogout={handleLogout} />;
  }

  // Fallback
  return <UserLogin onLogin={handleLogin} onSwitchToRegister={switchToRegister} />;
};

export default UserAuth;