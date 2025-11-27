// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import LandingPage from "./LandingPage";
import Support from "./Support";
import Contact from "./Contact";
import Donate from "./Donate";

export default function App() {
  return (
    <Router>
      {/* Navbar is OUTSIDE ROUTES → always visible */}
      <Navbar />

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/support" element={<Support />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/donate" element={<Donate />} />
      </Routes>
    </Router>
  );
}
