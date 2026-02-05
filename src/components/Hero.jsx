import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./Hero.css";


const Hero = () => {
  return (
    <section className="hero" id="home">
      <video
        className="hero-video"
        src="/Video/WhatsApp Video 2025-04-03 at 10.57.19 AM.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="hero-overlay"></div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        <h1 className="hero-title">Ngigztingz59</h1>
        <p className="hero-tagline">Redefine the Streets</p>

        {/* Navigate to Lookbook route instead of using #lookbook */}
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link to="/Lookbook" className="hero-btn">
            Explore Collection
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;