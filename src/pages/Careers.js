import React from 'react'
import "./Carr.css";

function Careers() {
  return (
    <div className="career-container">

      <h1>Careers at Our Company</h1>
      <p>Join our team and build your future with us. We are always looking for passionate and talented individuals.</p>

      <h2>Why Join Us?</h2>
      <ul>
        <li>✔ Growth opportunities in latest technologies</li>
        <li>✔ Friendly and supportive work environment</li>
        <li>✔ Work on real-world projects</li>
        <li>✔ Learning and development support</li>
      </ul>

      <h2>Open Positions</h2>

      <div className="job-container">

        <div className="job-card">
          <h3>Java Developer</h3>
          <p>Experience: 0-2 Years</p>
          <p>Skills: Java, Spring Boot, REST APIs</p>
        </div>

        <div className="job-card">
          <h3>Frontend Developer</h3>
          <p>Experience: 0-2 Years</p>
          <p>Skills: React JS, HTML, CSS, JavaScript</p>
        </div>

        <div className="job-card">
          <h3>Full Stack Developer</h3>
          <p>Experience: 1-3 Years</p>
          <p>Skills: React + Spring Boot</p>
        </div>

      </div>

    </div>
  );
}

export default Careers;