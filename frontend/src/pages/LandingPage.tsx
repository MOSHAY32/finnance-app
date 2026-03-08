import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./LandingPage.css";

// ================== IMPORT ASSETS ==================
import heroImage from "../assets/hero.jpg";
import feature1 from "../assets/feature1.jpg";
import feature2 from "../assets/feature2.jpg";
import feature3 from "../assets/feature3.jpg";
import feature4 from "../assets/feature4.jpg";

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7 } }
  };

  const featureImages = [feature1, feature2, feature3, feature4];

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div className="landing-wrapper">

      {/* ================= NAVBAR ================= */}
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="logo-box">
          <div className="logo-icon">mm</div>
          <div className="logo-text">
            <span className="logo-my">My</span>
            <span className="logo-money">Money</span>
          </div>
        </div>

        {/* Nav links דסקטופ */}
        <div className="nav-links">
          <a href="#features" className="btn-login">Features</a>
          <a href="#pricing" className="btn-login">Pricing</a>
          <Link to="/sign-in" className="btn-login">Login</Link>
          <Link to="/sign-up" className="nav-btn">Start Free</Link>
        </div>

        {/* Hamburger for mobile */}
        <div className={`hamburger ${menuOpen ? "active" : ""}`} onClick={toggleMenu}>
          <div></div>
          <div></div>
          <div></div>
        </div>

        {/* Nav links mobile */}
        <div className={`nav-links-mobile ${menuOpen ? "active" : ""}`}>
          <a href="#features" onClick={toggleMenu}  className="btn-login">Features</a>
          <a href="#pricing" onClick={toggleMenu} className="btn-login">Pricing</a>
          <Link to="/sign-in" className="btn-login" onClick={toggleMenu}>Login</Link>
          <Link to="/sign-up" className="nav-btn" onClick={toggleMenu}>Start Free</Link>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section
        className="hero"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <motion.div
          className="hero-content"
          initial="hidden"
          animate="show"
          variants={fadeUp}
        >
          <h1>Smart Investing Starts Here</h1>
          <p className="hero-subtext">
            Track, analyze and grow your portfolio with intelligent financial insights.
          </p>
          <div className="hero-buttons">
            <Link to="/sign-up" className="btn-primary">Start Free Trial</Link>
            <Link to="/sign-in" className="btn-secondary">Login</Link>
          </div>
        </motion.div>
      </section>

      {/* ================= FEATURES ================= */}
      <section id="features" className="features">
        <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
          Powerful Features
        </motion.h2>
        <div className="feature-rows">
          {[
            "Real-Time Portfolio Tracking",
            "AI Powered Insights",
            "Advanced Risk Monitoring",
            "Professional Reports"
          ].map((title, index) => (
            <motion.div
              key={index}
              className={`feature-row ${index % 2 === 1 ? "reverse" : ""}`}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <div className="feature-text">
                <h3>{title}</h3>
                <p>Clean, intuitive dashboards designed for serious investors.</p>
              </div>
              <div className="feature-image">
                <img src={featureImages[index]} alt={title} className="feature-img" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="final-cta">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
          <h2>Ready to grow smarter?</h2>
          <Link to="/sign-up" className="btn-primary large">Create Free Account</Link>
        </motion.div>
      </section>

      {/* ================= PRICING ================= */}
      <section id="pricing" className="pricing">
        <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
          Simple Pricing
        </motion.h2>
        <div className="pricing-grid">
          <div className="pricing-card">
            <h3>Starter</h3>
            <p className="price">$0</p>
            <p>Basic tracking tools</p>
            <Link to="/sign-up" className="btn-primary full">Get Started</Link>
          </div>
          <div className="pricing-card featured">
            <h3>Pro</h3>
            <p className="price">$19</p>
            <p>Full analytics & insights</p>
            <Link to="/sign-up" className="btn-primary full">Start Free Trial</Link>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="logo-box">
          <div className="logo-icon">MM</div>
          <div className="logo-text">
            <span className="logo-my">My</span>
            <span className="logo-money">Money</span>
          </div>
        </div>
        <p>© 2026 All rights reserved</p>
        <div className="footer-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Support</a>
        </div>
      </footer>

    </div>
  );
}