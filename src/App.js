import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import About from "./pages/About";
import UserInfo from "./pages/UserInfo";
import NotFound from "./pages/NotFound";
import Careers from "./pages/Careers";
import ApplicationService from "./pages/ApplicationService";
import Services from "./pages/Services";

import ContactUs from "./pages/ContactUs";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/applicationService" element={<ApplicationService />} />
        <Route path="/about" element={<About />} />
         <Route path="/services" element={<Services />} />
        <Route path="/careers" element={<Careers />} />
          <Route path="/contactUs" element={<ContactUs />} />
        <Route path="/user-info" element={<UserInfo />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
