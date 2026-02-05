import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./lookbook.css";

const items = [
  { id: 1, name: "Urban Hoodie", image: "Images/gost.jpeg", price: "Ksh 3,500" },
  { id: 2, name: "Street Cargo Pants", image: "Images/pants.jpeg", price: "Ksh 4,000" },
  { id: 3, name: "Classic Oversized Tee", image: "Images/l.jpeg", price: "Ksh 2,000" },
  { id: 4, name: "Denim Street Jacket", image: "/Images/two.jpeg", price: "Ksh 5,200" },
  { id: 5, name: "Chunky Sneakers", image: "/Images/drinking.jpeg", price: "Ksh 6,000" },
  { id: 6, name: "Street Cap", image: "/Images/cap.jpeg", price: "Ksh 1,800" },
  { id: 7, name: " crop top", image: "/Images/crop top.jpeg", price: "Ksh 1,800" },
];

const Lookbook = () => {
  return (
    <section className="lookbook" id="lookbook">
      <h2 className="lookbook-title">Lookbook</h2>
      <div className="lookbook-grid">
        {items.map((item) => (
          <motion.div
            key={item.id}
            className="lookbook-card"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <Link to={`/product/${item.id}`}>
              <img src={item.image} alt={item.name} className="lookbook-image" />
              <div className="lookbook-overlay">
                <h3>{item.name}</h3>
                <p>{item.price}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Lookbook;

