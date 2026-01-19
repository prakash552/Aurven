import React, { useState, useEffect } from 'react';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaSave, FaEdit, FaLock, FaSignOutAlt, FaTimes, FaArrowLeft } from 'react-icons/fa';

import './UserProfile.css';

const UserProfile = ({ onLogout }) => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [changePassword, setChangePassword] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('current-user') || 'null');
    if (currentUser) {
      setUser(currentUser);
      // Parse address if it's in full format
      const addressParts = currentUser.address?.split(', ') || ['', '', ''];
      setFormData({
        name: currentUser.name || '',
        email: currentUser.email || '',
        phone: currentUser.phone || '',
        address: addressParts[0] || '',
        city: addressParts[1] || '',
        state: addressParts[2]?.split(' - ')[0] || '',
        zipCode: addressParts[2]?.split(' - ')[1] || ''
      });
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setChangePassword(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Phone number must be 10 digits';
    }
    
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }
    
    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }
    
    if (!formData.state.trim()) {
      newErrors.state = 'State is required';
    }
    
    if (!formData.zipCode.trim()) {
      newErrors.zipCode = 'ZIP code is required';
    } else if (!/^\d{6}$/.test(formData.zipCode)) {
      newErrors.zipCode = 'ZIP code must be 6 digits';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePasswordForm = () => {
    const newErrors = {};
    
    if (!changePassword.currentPassword) {
      newErrors.currentPassword = 'Current password is required';
    }
    
    if (!changePassword.newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (changePassword.newPassword.length < 6) {
      newErrors.newPassword = 'Password must be at least 6 characters';
    }
    
    if (changePassword.newPassword !== changePassword.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update user data
      const updatedUser = {
        ...user,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.zipCode}`
      };
      
      // Update localStorage
      localStorage.setItem('current-user', JSON.stringify(updatedUser));
      
      // Update in registered users list
      const registeredUsers = JSON.parse(localStorage.getItem('registered-users') || '[]');
      const updatedUsers = registeredUsers.map(u => 
        u.id === user.id ? { ...u, ...updatedUser } : u
      );
      localStorage.setItem('registered-users', JSON.stringify(updatedUsers));
      
      setUser(updatedUser);
      setIsEditing(false);
      
      // Show success message
      alert('Profile updated successfully!');
      
    } catch (err) {
      setErrors({ general: 'Failed to update profile. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async () => {
    if (!validatePasswordForm()) {
      return;
    }

    try {
      setLoading(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real app, you would verify current password here
      // For demo purposes, we'll just update it
      
      // Update password in registered users
      const registeredUsers = JSON.parse(localStorage.getItem('registered-users') || '[]');
      const updatedUsers = registeredUsers.map(u => 
        u.id === user.id ? { ...u, password: changePassword.newPassword } : u
      );
      localStorage.setItem('registered-users', JSON.stringify(updatedUsers));
      
      // Reset password form
      setChangePassword({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setShowPasswordForm(false);
      
      alert('Password changed successfully!');
      
    } catch (err) {
      setErrors({ passwordGeneral: 'Failed to change password. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('user-authenticated');
      localStorage.removeItem('current-user');
      onLogout();
    }
  };

  const handleCloseProfile = () => {
    // Navigate back to home page
    window.location.href = '/';
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="user-profile-page">
      
      {/* Close/Back Button at Top */}
      <button className="close-profile-top-btn" onClick={handleCloseProfile}>
        <FaArrowLeft /> Back to Home
      </button>
      
      <div className="profile-container">
        <div className="profile-header">
          <div className="profile-avatar">
            <FaUser />
          </div>
          <div className="profile-info">
            <h1>{user.name}</h1>
            <p className="profile-email">{user.email}</p>
            <p className="profile-member">Member since {new Date().getFullYear()}</p>
          </div>
          <div className="profile-actions">
            {!isEditing ? (
              <button className="edit-btn" onClick={() => setIsEditing(true)}>
                <FaEdit /> Edit Profile
              </button>
            ) : (
              <div className="edit-actions">
                <button className="save-btn" onClick={handleSave} disabled={loading}>
                  <FaSave /> {loading ? 'Saving...' : 'Save Changes'}
                </button>
                <button className="cancel-btn" onClick={() => setIsEditing(false)}>
                  Cancel
                </button>
              </div>
            )}
            <button className="logout-btn" onClick={handleLogout}>
              <FaSignOutAlt /> Logout
            </button>
          </div>
        </div>

        <div className="profile-content">
          {errors.general && <div className="error-message">{errors.general}</div>}
          
          <div className="profile-section">
            <h2>Personal Information</h2>
            <div className="info-grid">
              <div className="info-item">
                <label><FaUser /> Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    disabled
                    className="readonly-input"
                    title="Name cannot be changed after registration"
                  />
                ) : (
                  <p>{user.name}</p>
                )}
              </div>
              
              <div className="info-item">
                <label><FaEnvelope /> Email Address</label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled
                    className="readonly-input"
                    title="Email cannot be changed"
                  />
                ) : (
                  <p>{user.email}</p>
                )}
              </div>
              
              <div className="info-item">
                <label><FaPhone /> Phone Number</label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={errors.phone ? 'error' : ''}
                  />
                ) : (
                  <p>{user.phone}</p>
                )}
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>
            </div>
          </div>

          <div className="profile-section">
            <h2><FaMapMarkerAlt /> Address Information</h2>
            <div className="info-grid">
              <div className="info-item full-width">
                <label>Street Address</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House number, street name"
                    className={errors.address ? 'error' : ''}
                  />
                ) : (
                  <p>{formData.address}</p>
                )}
                {errors.address && <span className="error-text">{errors.address}</span>}
              </div>
              
              <div className="info-item">
                <label>City</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className={errors.city ? 'error' : ''}
                  />
                ) : (
                  <p>{formData.city}</p>
                )}
                {errors.city && <span className="error-text">{errors.city}</span>}
              </div>
              
              <div className="info-item">
                <label>State</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className={errors.state ? 'error' : ''}
                  />
                ) : (
                  <p>{formData.state}</p>
                )}
                {errors.state && <span className="error-text">{errors.state}</span>}
              </div>
              
              <div className="info-item">
                <label>ZIP Code</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    placeholder="6-digit ZIP code"
                    className={errors.zipCode ? 'error' : ''}
                  />
                ) : (
                  <p>{formData.zipCode}</p>
                )}
                {errors.zipCode && <span className="error-text">{errors.zipCode}</span>}
              </div>
            </div>
          </div>

          <div className="profile-section">
            <h2><FaLock /> Security Settings</h2>
            {!showPasswordForm ? (
              <button 
                className="change-password-btn"
                onClick={() => setShowPasswordForm(true)}
              >
                Change Password
              </button>
            ) : (
              <div className="password-form">
                {errors.passwordGeneral && <div className="error-message">{errors.passwordGeneral}</div>}
                
                <div className="form-group">
                  <label>Current Password</label>
                  <input
                    type="password"
                    name="currentPassword"
                    value={changePassword.currentPassword}
                    onChange={handlePasswordChange}
                    className={errors.currentPassword ? 'error' : ''}
                  />
                  {errors.currentPassword && <span className="error-text">{errors.currentPassword}</span>}
                </div>
                
                <div className="form-group">
                  <label>New Password</label>
                  <input
                    type="password"
                    name="newPassword"
                    value={changePassword.newPassword}
                    onChange={handlePasswordChange}
                    placeholder="Minimum 6 characters"
                    className={errors.newPassword ? 'error' : ''}
                  />
                  {errors.newPassword && <span className="error-text">{errors.newPassword}</span>}
                </div>
                
                <div className="form-group">
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={changePassword.confirmPassword}
                    onChange={handlePasswordChange}
                    className={errors.confirmPassword ? 'error' : ''}
                  />
                  {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
                </div>
                
                <div className="password-actions">
                  <button 
                    className="save-password-btn" 
                    onClick={handleChangePassword}
                    disabled={loading}
                  >
                    {loading ? 'Changing...' : 'Change Password'}
                  </button>
                  <button 
                    className="cancel-password-btn" 
                    onClick={() => {
                      setShowPasswordForm(false);
                      setChangePassword({
                        currentPassword: '',
                        newPassword: '',
                        confirmPassword: ''
                      });
                      setErrors({});
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;