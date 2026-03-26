import React, { useState } from "react";
import "./Cus.css";

function ContactUs() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent Successfully!");
  };

  return (
    


 
    <div className=" contact-container">

      {/* Header */}
      <h1>Contact Us</h1>
      <p>
        Have questions or need help? Our team is always ready to assist you.
        Reach out to us anytime and we’ll respond as soon as possible.
      </p>

      {/* Main Section */}
      <div className="contact-box">

        {/* Left Side Info */}
        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p>📧 support@avino.com</p>
          <p>📞 +91 9876543210</p>
          <p>📍 Pune, Maharashtra, India</p>

          <h3>Business Hours</h3>
          <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
          <p>Saturday: 10:00 AM - 2:00 PM</p>
          <p>Sunday: Closed</p>

          <h3>Why Contact Us?</h3>
          <ul>
            <li>✔ Project inquiries</li>
            <li>✔ Job-related questions</li>
            <li>✔ Technical support</li>
            <li>✔ General queries</li>
          </ul>
        </div>

        {/* Right Side Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          
          <h3>Send us a Message</h3>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">Send Message</button>

        </form>

      </div>

      {/* Extra Section */}
      <div className="contact-extra">
        <h2>Our Location</h2>
        <p>
          We are located in Pune Mumbai  Banglore, one of India’s fastest-growing IT hubs.
          Feel free to visit us during working hours.
        </p>

        {/* Map Placeholder */}
        <div className="map-box">
          <p>📍 Google Map will be here</p>
        </div>
      </div>

    </div>
     
  );
}

export default ContactUs;