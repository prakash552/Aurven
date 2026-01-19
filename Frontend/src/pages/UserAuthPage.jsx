import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserAuth from '../components/UserAuth';
import './UserAuthPage.css';

const UserAuthPage = () => {
  const navigate = useNavigate();
  const [showAuth, setShowAuth] = useState(true);

  const handleProfileOpen = () => {
    setShowAuth(false);
    navigate('/profile');
  };

  const handleProfileClose = () => {
    setShowAuth(true);
    navigate('/');
  };

  return (
    <div className="user-auth-page">
      {showAuth && (
        <UserAuth 
          onProfileOpen={handleProfileOpen}
          onProfileClose={handleProfileClose}
        />
      )}
    </div>
  );
};

export default UserAuthPage;