import React from "react";
import { motion } from "framer-motion";
import { Instagram, MessageCircle } from "lucide-react";
import "./About.css";

const AboutContact = () => {
  return (
    <section className="about-page">
      {/* Hero Section */}
      <div className="about-hero">
        <video
          className="about-video"
          src="/Video/about.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="about-overlay"></div>

        <motion.div
          className="about-hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          <h1>Ngigztingz59</h1>
          <p>Redefining Streetwear, One Piece at a Time.</p>
        </motion.div>
      </div>

      {/* About Info Section */}
      <motion.div
        className="about-info"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        <div className="about-container">
          <p>
            Ngigztingz59 is more than a brand — it’s a movement. Inspired by
            the streets, driven by individuality, and crafted for those who
            refuse to blend in.
          </p>
          <p>
            Every design represents boldness, creativity, and the power of
            standing out in your own skin. Join the community redefining
            streetwear worldwide.
          </p>
        </div>
      </motion.div>

      {/* Social Media Section */}
      <div className="contact-section">
        <h2>Connect With Us</h2>
        <div className="social-links">
          {/* Instagram */}
          <a
            href="https://www.instagram.com/ngigztingz59/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram size={36} />
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/254748701618"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={36} />
          </a>

          {/* TikTok */}
          <a
            href="https://www.tiktok.com/@ngigztingz59"
            target="_blank"
            rel="noopener noreferrer"
            className="tiktok-icon"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12.025 2c.393 0 .78.012 1.163.036a5.865 5.865 0 0 0 5.555 5.555A6.07 6.07 0 0 0 19 8.025v3.084a9.09 9.09 0 0 1-4.727-1.362v5.709a5.922 5.922 0 1 1-5.922-5.922c.179 0 .357.009.533.027v3.09a2.832 2.832 0 1 0 1.98 2.711V2h1.161z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutContact;
