import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow-sm">
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand fw-bold" to="/">
          <span style={{ color: "#ff4d4d" }}>Cancer</span> Awareness
        </Link>

        {/* Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setOpen(!open)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className={`collapse navbar-collapse ${open ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link
                className="nav-link text-white"
                to="/"
                onClick={() => setOpen(false)}
              >
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link text-white"
                to="/support"
                onClick={() => setOpen(false)}
              >
                Support
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link text-white"
                to="/contact"
                onClick={() => setOpen(false)}
              >
                Contact
              </Link>
            </li>

            <li className="nav-item ms-lg-3">
              <Link
                className="btn btn-danger px-3 fw-semibold"
                to="/donate"
                onClick={() => setOpen(false)}
              >
                Donate
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
