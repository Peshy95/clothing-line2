import { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { CartContext } from "../contexts/CartContext"; // 🟢 Access cart data
import "./Navbar.css";

const Navbar = ({ onCartClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { cart } = useContext(CartContext);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Lookbook", path: "/lookbook" },
    // { name: "Contact", path: "/contact" },
   { name: "About", path: "/about" },
  ];

  // 🧮 Count total items in cart
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // 🧭 Detect scrolling to change background
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`navbar ${scrolled ? "scrolled" : ""}`}
    >
      <div className="navbar-container">
        {/* Logo / Brand */}
        <Link to="/" className="navbar-logo">
          Ngigztingz<span>59</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="nav-links">
          {navLinks.map((link) => (
            <Link key={link.name} to={link.path} className="nav-link">
              {link.name}
            </Link>
          ))}
        </div>

        {/* 🛒 Cart Icon */}
        <button className="cart-btn" onClick={onCartClick}>
          <ShoppingBag size={24} />
          {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
        </button>

        {/* Mobile Menu Button */}
        <button
          className="menu-button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <motion.div
          className="mobile-menu"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <ul>
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="mobile-link"
                >
                  {link.name}
                </Link>
              </li>
            ))}
            {/* Cart Option on Mobile */}
            <li>
              <button
                onClick={() => {
                  onCartClick();
                  setIsOpen(false);
                }}
                className="mobile-link"
              >
                🛒 View Cart ({totalItems})
              </button>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
