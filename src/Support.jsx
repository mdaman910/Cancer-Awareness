import React from "react";
import "./Support.css";
import {
  FaHeartbeat,
  FaUserNurse,
  FaHandHoldingHeart,
  FaPhoneAlt,
} from "react-icons/fa";
import Footer from "./Footer";

export default function Support() {
  return (
    <>
      <div className="support-wrapper" id="support">
        {/* HEADER */}
        <section className="support-header">
          <h1>
            How We <span>Support</span> You
          </h1>
          <p>
            Our mission is to provide emotional support, awareness guidance,
            early detection help, and reliable resources for individuals and
            families fighting cancer.
          </p>
        </section>

        {/* INFO CARDS */}
        <section className="support-cards">
          <div className="support-card">
            <div className="icon-box red">
              <FaHeartbeat />
            </div>
            <h3>Awareness & Prevention</h3>
            <p>
              Learn about symptoms, screening methods, risk factors, and
              preventive measures to detect cancer early and stay informed.
            </p>
          </div>

          <div className="support-card">
            <div className="icon-box red">
              <FaUserNurse />
            </div>
            <h3>Medical Guidance</h3>
            <p>
              Get clarity on treatment options, hospital suggestions, expert
              contacts, and trustworthy medical information.
            </p>
          </div>

          <div className="support-card">
            <div className="icon-box red">
              <FaHandHoldingHeart />
            </div>
            <h3>Emotional Support</h3>
            <p>
              We provide counseling support and connect you with people who
              understand the emotional journey of cancer.
            </p>
          </div>

          <div className="support-card">
            <div className="icon-box red">
              <FaPhoneAlt />
            </div>
            <h3>24/7 Helpline</h3>
            <p>
              Call our support team anytime for help, guidance, or emergency
              assistance. You are never alone in this fight.
            </p>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="cta-box">
          <h2>You Are Not Alone</h2>
          <p>
            Connect with us for support, guidance, or questions. We're here to
            help every step of the way.
          </p>
          <a href="#contact" className="cta-btn">
            Get Support
          </a>
        </section>
      </div>
      {/* <Footer /> */}
    </>
  );
}
