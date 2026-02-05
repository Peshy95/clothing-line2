import React, { useContext, useState } from "react";
import { CartContext } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";
import "./CheckoutPage.css";

const CheckoutPage = () => {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🟢 Replace your old handlePlaceOrder with this one
  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.address || !formData.phone) {
      alert("Please fill in all required fields.");
      return;
    }

    const order = {
      id: Date.now(),
      customer: formData,
      items: cart,
      total: calculateTotal(),
      date: new Date().toLocaleString(),
      status: "Pending",
    };

    // 🟢 Save order to localStorage
    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
    existingOrders.push(order);
    localStorage.setItem("orders", JSON.stringify(existingOrders));

    // 🟢 WhatsApp order
    const orderDetails = cart
      .map(
        (item) =>
          `${item.name} (${item.size}) x${item.quantity} - Ksh ${item.price}`
      )
      .join("%0A");

    const message = `🛍️ *New Order from ${formData.name}*%0A
📞 Phone: ${formData.phone}%0A
🏠 Address: ${formData.address}%0A
-----------------------------%0A
${orderDetails}%0A
-----------------------------%0A
💰 *Total: Ksh ${calculateTotal()}*`;

    // 🟢 Change the number below to your real WhatsApp business number
    window.open(`https://wa.me/254748701618?text=${message}`, "_blank");

    clearCart();
    navigate("/");
  };

  const calculateTotal = () => {
    return cart
      .reduce((sum, item) => {
        const cleanPrice = parseFloat(String(item.price).replace(/[^0-9.]/g, ""));
        return sum + cleanPrice * (item.quantity || 1);
      }, 0)
      .toLocaleString();
  };

  return (
    <div className="checkout-page">
      <h1>Checkout 🛒</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty 😕</p>
      ) : (
        <div className="checkout-container">
          {/* Order Summary */}
          <div className="order-summary">
            <h2>Order Summary</h2>
            {cart.map((item, index) => (
              <div key={index} className="order-item">
                <img src={item.image} alt={item.name} />
                <div>
                  <p>{item.name}</p>
                  <p>Size: {item.size}</p>
                  <p>Qty: {item.quantity}</p>
                  <p>Ksh {item.price}</p>
                </div>
              </div>
            ))}
            <h3>Total: Ksh {calculateTotal()}</h3>
          </div>

          {/* Checkout Form */}
          <form className="checkout-form" onSubmit={handlePlaceOrder}>
            <h2>Shipping Details</h2>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
            <textarea
              name="address"
              placeholder="Shipping Address"
              value={formData.address}
              onChange={handleChange}
              required
            />
            <h2>Payment Method</h2>
            <select
              name="payment"
              value={formData.payment}
              onChange={handleChange}
            >
            
              <option value="mpesa">M-Pesa</option>
              <option value="cod">Cash on Delivery</option>
            </select>
            <button type="submit">Place Order</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;
