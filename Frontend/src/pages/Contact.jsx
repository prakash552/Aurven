import React, { useState, useEffect } from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaInstagram, FaTwitter, FaFacebook, FaLinkedin } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const subjectOptions = [
    'General Inquiry',
    'Product Information',
    'Service Request',
    'Order Status',
    'Technical Support',
    'Partnership Opportunities',
    'Custom Orders',
    'Other'
  ];
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    // Reset form after submission
    setFormData({ name: '', email: '', subject: '', message: '' });
    
    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 3000);
  };

  // Animation effect for contact sections
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
            entry.target.classList.add('animated');
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('.contact-section');
    sections.forEach(section => {
      observer.observe(section);
    });

    return () => {
      sections.forEach(section => {
        observer.unobserve(section);
      });
    };
  }, []);

  return (
    <div className="contact-page">
      <Navbar />
      
      <div className="contact-container">
        {/* Hero Section */}
        <section className="contact-hero">
          <div className="hero-content">
            <h1 className="contact-title">GET IN TOUCH</h1>
            <p className="contact-subtitle">We'd love to hear from you. Reach out to us for any inquiries.</p>
            <div className="divider"></div>
          </div>
        </section>

        {/* Contact Information Section */}
        <section id="info" className="contact-section info-section">
          <div className="section-header">
            <h2 className="section-title">CONTACT INFORMATION</h2>
            <p className="section-subtitle">Find us at our flagship store or reach out through various channels</p>
          </div>
          
          <div className="contact-grid">
            <div className="contact-card location-card">
              <div className="card-icon">
                <FaMapMarkerAlt />
              </div>
              <h3>Our Location</h3>
              <p>500 Luxury Avenue<br />Swiss Quarter, Geneva<br />CH-1201</p>
            </div>
            
            <div className="contact-card phone-card">
              <div className="card-icon">
                <FaPhone />
              </div>
              <h3>Call Us</h3>
              <p>+91 6387528269<br />+91 9876543210</p>
            </div>
            
            <div className="contact-card email-card">
              <div className="card-icon">
                <FaEnvelope />
              </div>
              <h3>Email Us</h3>
              <p>info@aurven.com<br />support@aurven.com</p>
            </div>
            
            <div className="contact-card hours-card">
              <div className="card-icon">
                <FaClock />
              </div>
              <h3>Opening Hours</h3>
              <p>Monday - Friday: 10AM - 8PM<br />Saturday: 10AM - 9PM<br />Sunday: 12PM - 6PM</p>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section id="form" className="contact-section form-section">
          <div className="section-header">
            <h2 className="section-title">SEND US A MESSAGE</h2>
            <p className="section-subtitle">Fill out the form below and our team will get back to you soon</p>
          </div>
          
          <div className="form-container">
            {isSubmitted && (
              <div className="success-message">
                Thank you for your message! We'll get back to you shortly.
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              
              <div className="form-group">
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>Select a subject</option>
                  {subjectOptions.map((option, index) => (
                    <option key={index} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="submit-btn">
                SEND MESSAGE
              </button>
            </form>
          </div>
        </section>

        {/* Social Media Section */}
        <section id="social" className="contact-section social-section">
          <div className="section-header">
            <h2 className="section-title">FOLLOW US</h2>
            <p className="section-subtitle">Stay connected with us on social media</p>
          </div>
          
          <div className="social-grid">
            <div className="social-card instagram-card">
              <FaInstagram className="social-icon" />
              <h3>Instagram</h3>
              <p>@aurven_luxury</p>
              <a href="#" className="follow-btn">FOLLOW</a>
            </div>
            
            <div className="social-card twitter-card">
              <FaTwitter className="social-icon" />
              <h3>Twitter</h3>
              <p>@aurven_watches</p>
              <a href="#" className="follow-btn">FOLLOW</a>
            </div>
            
            <div className="social-card facebook-card">
              <FaFacebook className="social-icon" />
              <h3>Facebook</h3>
              <p>AURVÉN Luxury</p>
              <a href="#" className="follow-btn">LIKE</a>
            </div>
            
            <div className="social-card linkedin-card">
              <FaLinkedin className="social-icon" />
              <h3>LinkedIn</h3>
              <p>AURVÉN Watches</p>
              <a href="#" className="follow-btn">CONNECT</a>
            </div>
          </div>
        </section>

      </div>
      <Footer />
    </div>
  );
};

export default Contact;