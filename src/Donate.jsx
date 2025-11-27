import React, { useState } from "react";
import "./Donate.css";
import { FaHeart, FaLock, FaHandHoldingHeart } from "react-icons/fa";
import Footer from "./Footer";

export default function Donate() {
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [customAmount, setCustomAmount] = useState("");

  const presetAmounts = [100, 250, 500, 1000, 2000];

  return (
    <>
      <div className="donate-wrapper" id="donate">
        {/* HEADER */}
        <div className="donate-header">
          <h1>
            Make a <span>Difference</span>
          </h1>
          <p>
            Your contribution supports cancer patients with awareness programs,
            early detection help, emotional guidance, and life-saving resources.
          </p>
        </div>

        {/* DONATION CARD */}
        <div className="donate-card">
          <h2 className="donate-title">
            <FaHeart className="heart-icon" /> Choose Donation Amount
          </h2>

          <div className="amount-box">
            {presetAmounts.map((amt) => (
              <button
                key={amt}
                className={`amount-btn ${
                  selectedAmount === amt ? "active" : ""
                }`}
                onClick={() => {
                  setSelectedAmount(amt);
                  setCustomAmount("");
                }}
              >
                ₹{amt}
              </button>
            ))}
          </div>

          {/* CUSTOM AMOUNT */}
          <div className="custom-input">
            <label>Custom Amount (₹)</label>
            <input
              type="number"
              placeholder="Enter amount"
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                setSelectedAmount(null);
              }}
            />
          </div>

          {/* DONATE BUTTON */}
          <button className="donate-btn">Donate Now</button>

          <p className="secure-text">
            <FaLock /> Secure Payment – Your donation is safe.
          </p>
        </div>

        {/* WHY DONATE SECTION */}
        <section className="why-donate">
          <h2>Why Your Support Matters</h2>

          <div className="why-grid">
            <div className="why-item">
              <FaHandHoldingHeart className="why-icon" />
              <h4>Support Patients</h4>
              <p>
                Your donation helps families afford screenings, early detection
                tests, and emotional support programs.
              </p>
            </div>

            <div className="why-item">
              <FaHeart className="why-icon" />
              <h4>Awareness Programs</h4>
              <p>
                We conduct awareness drives to educate people about symptoms,
                treatments, and prevention.
              </p>
            </div>

            <div className="why-item">
              <FaLock className="why-icon" />
              <h4>Secure & Transparent</h4>
              <p>
                Every donation is used responsibly and transparently for cancer
                care initiatives.
              </p>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
