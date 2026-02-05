import React, { useEffect, useState } from "react";
import "./OrdersPage.css";

const ADMIN_PIN = "1234"; // 🔒 change this to your secret PIN

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [accessGranted, setAccessGranted] = useState(false);
  const [enteredPin, setEnteredPin] = useState("");

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(savedOrders);
  }, []);

  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (enteredPin === ADMIN_PIN) {
      setAccessGranted(true);
    } else {
      alert("❌ Incorrect PIN");
    }
  };

  const markDelivered = (id) => {
    const updated = orders.map((o) =>
      o.id === id ? { ...o, status: "Delivered ✅" } : o
    );
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  const deleteOrder = (id) => {
    const updated = orders.filter((o) => o.id !== id);
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  if (!accessGranted) {
    return (
      <div className="orders-lock">
        <h1>🔒 Admin Access Required</h1>
        <form onSubmit={handlePinSubmit}>
          <input
            type="password"
            placeholder="Enter Admin PIN"
            value={enteredPin}
            onChange={(e) => setEnteredPin(e.target.value)}
          />
          <button type="submit">Unlock</button>
        </form>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <h1>📦 Orders Dashboard</h1>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order.id}>
              <h3>{order.customer.name}</h3>
              <p><strong>Phone:</strong> {order.customer.phone}</p>
              <p><strong>Address:</strong> {order.customer.address}</p>
              <p><strong>Payment:</strong> {order.customer.payment}</p>
              <p><strong>Date:</strong> {order.date}</p>
              <p><strong>Status:</strong> {order.status}</p>

              <ul>
                {order.items.map((item, i) => (
                  <li key={i}>
                    {item.name} ({item.size}) x{item.quantity} - Ksh {item.price}
                  </li>
                ))}
              </ul>

              <h4>Total: Ksh {order.total}</h4>

              <div className="order-actions">
                <button onClick={() => markDelivered(order.id)}>✅ Delivered</button>
                <button onClick={() => deleteOrder(order.id)}>🗑️ Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
