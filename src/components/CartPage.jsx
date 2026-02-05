import React, { useContext } from "react";
import { CartContext } from "../contexts/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { Trash2 } from "lucide-react"; // ✅ Import the trash icon
import "./CartPage.css";

const CartPage = () => {
  const { cart = [], updateQuantity, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  const calculateTotal = () => {
    return cart
      .reduce((sum, item) => {
        const cleanPrice = parseFloat(String(item.price).replace(/[^0-9.]/g, ""));
        return sum + cleanPrice * (item.quantity || 1);
      }, 0)
      .toLocaleString();
  };

  return (
    <div className="cart-page">
      <h1>Your Cart 🛒</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty 😕</p>
          <Link to="/lookbook" className="shop-btn">
            ← Back to Shop
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item, index) => (
              <div className="cart-row" key={`${item.id}-${item.size}-${index}`}>
                <img src={item.image} alt={item.name} className="cart-img" />
                <div className="cart-details">
                  <h3>{item.name}</h3>
                  <p>Size: {item.size}</p>
                  <p>Price: Ksh {item.price}</p>

                  <div className="quantity-control">
                    {item.quantity > 1 ? (
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.size, item.quantity - 1)
                        }
                      >
                        -
                      </button>
                    ) : (
                      <button
                        onClick={() => removeFromCart(item.id, item.size)}
                        className="trash-btn"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                    <span>{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.size, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>
              Total: <span>Ksh {calculateTotal()}</span>
            </h2>
            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout →
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
