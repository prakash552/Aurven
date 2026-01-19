import React from 'react';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Heritage from '../components/Heritage';
import Images from '../components/Images';
import Footer from '../components/Footer';

// navigateTo prop ki ab zaroorat nahi hai
function Home() {
  return (
    <div>
      <TopBar />
      {/* Navbar khud hi routing handle kar lega */}
      <Navbar isTransparent={true} /> 
      
      {/* Har section ko ek ID dein taaki Navbar se scroll ho sake */}
      <section id="hero">
        <Hero />
      </section>
      
      <section id="about">
        <Heritage />
      </section>
      
      <Images />
      
      <section id="contact">
        <Footer />
      </section>
    </div>
  );
}

export default Home;
