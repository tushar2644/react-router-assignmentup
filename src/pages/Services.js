import React from "react";
import "./Services.css";

function Service() {
  return (
    
    <div className="career-container">

      <h1>Our Services</h1>
      <p>
        We deliver modern digital solutions to help your business grow faster.
      </p>

      <div className="job-container">

        <div className="job-card">
          <div className="icon">🌐</div>
          <h3>Web Development</h3>
          <p>Modern, responsive websites using latest technologies.</p>
        </div>

        <div className="job-card">
          <div className="icon">⚙️</div>
          <h3>Backend Development</h3>
          <p>Secure and scalable backend using Java & Spring Boot.</p>
        </div>

        <div className="job-card">
          <div className="icon">💻</div>
          <h3>Full Stack</h3>
          <p>Complete web apps using React + Spring Boot.</p>
        </div>

        <div className="job-card">
          <div className="icon">🔗</div>
          <h3>API Development</h3>
          <p>High-performance REST APIs for seamless integration.</p>
        </div>

        <div className="job-card">
          <div className="icon">☁️</div>
          <h3>Cloud Services</h3>
          <p>Deploy apps on cloud for scalability and speed.</p>
        </div>

        <div className="job-card">
          <div className="icon">🛠️</div>
          <h3>Support</h3>
          <p>24/7 maintenance and system support.</p>
        </div>

      </div>

    </div>
  
  );
}

export default Service;