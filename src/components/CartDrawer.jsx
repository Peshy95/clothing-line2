import React, { useContext } from "react";
import { CartContext } from "../contexts/CartContext";
import "./CartDrawer.css";

const CartDrawer = ({ isOpen, onClose }) => {
  const { cart } = useContext(CartContext);

  if (!isOpen) return null;

  // 🧮 Calculate total (remove "Ksh" and commas safely)
  const calculateTotal = () => {
    return cart
      .reduce((sum, item) => {
        const cleanPrice = parseFloat(item.price.replace(/[^0-9.]/g, ""));
        return sum + cleanPrice * item.quantity;
      }, 0)
      .toLocaleString();
  };

  return (
    <>
      {/* Background overlay */}
      <div className="cart-overlay" onClick={onClose}></div>

      {/* Drawer */}
      <div className="cart-drawer">
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="cart-body">
          {cart.length === 0 ? (
            <p>Your cart is empty 😕</p>
          ) : (
            cart.map((item, index) => (
              <div className="cart-item" key={index}>
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p>Size: {item.size}</p>
                  <p>Qty: {item.quantity}</p>
                  <p>Price: Ksh {item.price}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* 🟢 Total Section */}
        {cart.length > 0 && (
          <div className="cart-total">
            <h3>Total: <span>Ksh {calculateTotal()}</span></h3>
          </div>
        )}

        {/* 🟢 Actions */}
        <div className="cart-actions">
          <button className="continue-btn" onClick={onClose}>
            Continue Shopping
          </button>
          <a href="/cart" className="view-cart-btn">
            View Full Cart →
          </a>
        </div>
      </div>
    </>
  );
};

export default CartDrawer;
