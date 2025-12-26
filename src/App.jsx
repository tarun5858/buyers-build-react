// import { useState } from 'react'

import './App.css'
import "./assets/css/App.css";
// import "./assets/css/style.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Routes, Route } from "react-router-dom";
// import "./assets/css/bootstrap.min.css";
import Home from './pages/Home';
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/whatsappButton";
import ThankYou from "./components/ThankYou";
import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
function App() {

  const ScrollToTop = () => {
    // Get the current location object (which updates on navigation)
    const { pathname } = useLocation();

    useEffect(() => {
      // Scroll to the top of the page when the pathname changes
      window.scrollTo(0, 0);
    }, [pathname]); // This effect re-runs every time the URL path changes

    // This component renders nothing, it only handles the side effect (scrolling)
    return null;
  };
  return (
    <>
      <Header></Header>
      <WhatsAppButton></WhatsAppButton>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        
          <Route path="/thank-you" element={<ThankYou />} />
   
      </Routes>

      <Footer></Footer>
    </>
  )
}

export default App
