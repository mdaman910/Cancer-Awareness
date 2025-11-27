import React from "react";
import Quotes from "./Quotes";

import Support from "./Support.jsx";
import Contact from "./Contact.jsx";
import Donate from "./Donate.jsx";
import Footer from "./Footer.jsx";

export default function LandingPage() {
  return (
    <>
      <header
        className="d-flex align-items-center text-white"
        style={{
          height: "100vh",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1604881991720-f91add269bed?auto=format&fit=crop&w=1680&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Dark Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
          }}
        ></div>

        {/* Floating circles for premium UI */}
        <div
          style={{
            position: "absolute",
            width: "250px",
            height: "250px",
            background: "rgba(255, 77, 77, 0.25)",
            borderRadius: "50%",
            top: "-60px",
            left: "-60px",
            filter: "blur(60px)",
            animation: "pulse 6s infinite alternate",
          }}
        ></div>
        <div
          style={{
            position: "absolute",
            width: "300px",
            height: "300px",
            background: "rgba(255, 0, 0, 0.25)",
            borderRadius: "50%",
            bottom: "-80px",
            right: "-80px",
            filter: "blur(70px)",
            animation: "pulse 7s infinite alternate-reverse",
          }}
        ></div>

        {/* Content */}
        <div
          className="container text-center position-relative"
          style={{
            animation: "fadeIn 1.4s ease-out",
          }}
        >
          <h1
            className="fw-bold mb-3"
            style={{
              fontSize: "3.2rem",
              lineHeight: "1.2",
              animation: "slideDown 1.1s ease-out",
            }}
          >
            Together We Stand <br /> Against Cancer
          </h1>

          <p
            className="lead mb-4 text-light"
            style={{
              maxWidth: "650px",
              margin: "0 auto",
              fontSize: "1.2rem",
              opacity: 0.9,
              animation: "fadeIn 2s ease",
            }}
          >
            Awareness, early detection, and support can save lives — let’s join
            hands to create hope and healing.
          </p>

          {/* Call To Action Button */}
          <a
            href="#contact"
            className="btn btn-danger btn-lg px-4 py-2 fw-semibold shadow"
            style={{
              borderRadius: "30px",
              animation: "floatUp 2s ease-in-out infinite alternate",
            }}
          >
            Get Support
          </a>
        </div>
      </header>

      {/* SECTIONS */}
      <Quotes />
      <Support />
      <Contact />
      <Donate />

      {/* Inline Animation Styles */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideDown {
          0% { opacity: 0; transform: translateY(-30px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes floatUp {
          0% { transform: translateY(0); }
          100% { transform: translateY(-10px); }
        }

        @keyframes pulse {
          0% { opacity: 0.3; transform: scale(1); }
          100% { opacity: 0.6; transform: scale(1.2); }
        }
      `}</style>
    </>
  );
}
