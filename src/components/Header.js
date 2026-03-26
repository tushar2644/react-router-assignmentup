
import React from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">TDC <span> Software Solutions </span></div>
      <nav>
        <NavLink to="/" className="nav-link">Home</NavLink>
        {/* <NavLink to="/applicationService" className="nav-link">ApplicationService</NavLink> */}
        <NavLink to="/about" className="nav-link">About</NavLink>
         <NavLink to="/services" className="nav-link">Services</NavLink>
         
        <NavLink to="/careers" className="nav-link">Careers</NavLink>
         <NavLink to="/contactUs" className="nav-link">Contact_Us</NavLink>
        <NavLink to="/user-info" className="nav-link">User Info</NavLink>
      </nav>
    </header>
  );
}

export default Header;
