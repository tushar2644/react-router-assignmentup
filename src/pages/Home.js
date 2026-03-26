import React, { useState, useEffect } from "react";
import "./PageStyles.css";

function Home() {
  // 🔹 Image carousel state
  const images = [
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?crop=entropy&cs=tinysrgb&fit=crop&w=900&h=300&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?crop=entropy&cs=tinysrgb&fit=crop&w=900&h=300&q=80",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=tinysrgb&fit=crop&w=900&h=300&q=80",
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 2000); // 🔹 Change every 2 seconds
    return () => clearInterval(interval);
  }, []);

  // 🔹 Client logos
 // If using online URLs
const clients = [
  "https://upload.wikimedia.org/wikipedia/commons/4/44/Alkemi_Decor_logo.png",
  "https://upload.wikimedia.org/wikipedia/commons/4/44/BMW_logo_%28gray%29.png",
  "https://upload.wikimedia.org/wikipedia/commons/3/3a/Havells-logo.png",
  "https://upload.wikimedia.org/wikipedia/commons/1/12/Wiggles_logo.png",
  "https://upload.wikimedia.org/wikipedia/commons/4/42/DSM_logo.png",
  "https://upload.wikimedia.org/wikipedia/commons/d/d5/Dupont_logo.png"

];
  return (
    
    <div className="page home-page">

      {/* ORIGINAL CONTENT */}
      <h1 className="fade-in">
        Welcome To India's Largest Development Lab Partner of Digital India For e-Governance Software Development.
      </h1>
      <p className="fade-in delay-1">
        Empowering developers to build modern, responsive, and dynamic web applications
        using the latest React technologies with routing.
      </p>

      {/* ANIMATED BANNER */}
      <div className="banner-wrapper fade-in delay-2">
        <img
          src={images[currentImage]}
          alt="Teamwork and Collaboration"
          className="banner"
        />
      </div>

      {/* SERVICES SECTION */}
      <div className="section">
        <h2>Our Services</h2>
        <div className="job-container">
          <div className="job-card">
            <div className="icon">🌐</div>
            <h3>Web Development</h3>
            <p>Building responsive and scalable web applications.</p>
          </div>

          <div className="job-card">
            <div className="icon">⚙️</div>
            <h3>Backend Development</h3>
            <p>Robust APIs using Spring Boot and Java.</p>
          </div>

          <div className="job-card">
            <div className="icon">💻</div>
            <h3>Full Stack Development</h3>
            <p>Complete solutions using React and Spring Boot.</p>
          </div>
        </div>
      </div>

      {/* ABOUT SHORT */}
      <div className="section about">
        <h2>About Us</h2>
        <p>
          We are a passionate team focused on delivering high-quality software solutions.
          Our mission is to help businesses grow with modern technology and innovation.
        </p>
      </div>

      {/* FEATURES */}
      <div className="section">
        <h2>Why Choose Us?</h2>
        <div className="features">
          <div className="feature-card">
            <h3>🚀 Fast Delivery</h3>
            <p>On-time project delivery with quality assurance.</p>
          </div>

          <div className="feature-card">
            <h3>🔒 Secure</h3>
            <p>We follow best security practices for all applications.</p>
          </div>

          <div className="feature-card">
            <h3>💡 Innovation</h3>
            <p>Using latest tools and technologies to build modern apps.</p>
          </div>
        </div>
      </div>

      {/* 🔹 OUR CLIENTS SECTION */}
      <div className="section clients">
        <h2>Our Clients</h2>
        <div className="client-logos">
          {clients.map((logo, index) => (
            <img key={index} src={logo} alt={`Client ${index + 1}`} />
          ))}
        </div>
      </div>

      {/* CALL TO ACTION */}
      <div className="cta">
        <h2>Start Your Journey With Us</h2>
        <p>Let’s build something amazing together.</p>
        <button className="btn-primary">Contact Us</button>
      </div>

    </div>
  );
}

export default Home;