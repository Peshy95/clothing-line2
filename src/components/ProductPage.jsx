import { useParams, Link } from "react-router-dom";
import { useState, useContext, useEffect } from "react";
import { CartContext } from "../contexts/CartContext";
import CartDrawer from "../components/CartDrawer";
import "./ProductPage.css";

const products = [
  { id: 1, name: "Urban Hoodie", image: "/Images/gost.jpeg", price: "3500", description: "Soft cotton hoodie with bold Ngigztingz59 logo." },
  { id: 2, name: "Street Cargo Pants", image: "/Images/pants.jpeg", price: "4000", description: "Relaxed fit cargo pants, perfect for streetwear layering." },
  { id: 3, name: "Classic Oversized Tee", image: "/Images/l.jpeg", price: "2000", description: "Heavy cotton tee with minimal design for everyday drip." },
  { id: 4, name: "Denim Street Jacket", image: "/Images/two.jpeg", price: "5200", description: "Raw denim jacket with detailed stitching and strong character." },
  { id: 5, name: "Chunky Sneakers", image: "/Images/drinking.jpeg", price: "6000", description: "Modern chunky sneakers to complete your urban fit." },
  { id: 6, name: "Street Cap", image: "/Images/cap.jpeg", price: "1800", description: "Adjustable cap with embroidered logo — street classic." },
  { id: 7, name: "Crop top", image: "/Images/crop top(2).jpeg", price: "1800", description: "Stylish cropped top with Ngigztingz59 edge." },
];

const ProductPage = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const { addToCart } = useContext(CartContext);

  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [error, setError] = useState("");

  if (!product) return <h2>Product not found</h2>;

  // Auto-clear error after 3 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  // Handle quantity change
  const changeQuantity = (amount) => {
    setQuantity((q) => Math.max(1, q + amount));
  };

  const handleQuantityChange = (e) => {
    const value = Math.max(1, parseInt(e.target.value) || 1);
    setQuantity(value);
  };

  const handleBuy = () => {
    if (!selectedSize) {
      setError("⚠️ Please select a size before adding to cart.");
      return;
    }

    setError(""); // clear the error when size is selected

    addToCart({
      id: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      size: selectedSize,
      quantity,
    });

    setDrawerOpen(true);
  };

  return (
    <div className="product-page">
      <img src={product.image} alt={product.name} className="product-image" />

      <div className="product-info">
        <h1>{product.name}</h1>
        <p className="price">Ksh {Number(product.price).toLocaleString()}</p>
        <p className="desc">{product.description}</p>

        {/* Size Selector */}
        <div className="size-selector">
          <label>Select Size:</label>
          <select
            value={selectedSize}
            onChange={(e) => {
              setSelectedSize(e.target.value);
              setError("");
            }}
          >
            <option value="">--Choose--</option>
            <option value="S">S</option>
            <option value="M">M</option>
            <option value="L">L</option>
            <option value="XL">XL</option>
          </select>

          {error && <p className="error-text">{error}</p>}
        </div>

        {/* Quantity Selector */}
        <div className="quantity-selector">
          <label>Quantity:</label>
          <div className="quantity-control">
            <button onClick={() => changeQuantity(-1)}>-</button>
            <input
              type="number"
              value={quantity}
              onChange={handleQuantityChange}
            />
            <button onClick={() => changeQuantity(1)}>+</button>
          </div>
        </div>

        {/* Add to Cart Button */}
        <button className="buy-btn" onClick={handleBuy}>
          🛒 Add {quantity} to Cart
        </button>

        {/* Back Button */}
        <Link to="/lookbook" className="back-btn">
          ← Back to Lookbook
        </Link>
      </div>

      {/* Mini Cart Drawer */}
      <CartDrawer isOpen={isDrawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
};

export default ProductPage;
