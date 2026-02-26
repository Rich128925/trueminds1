import React, { useState } from "react";
import "./Explore.css";
import foodImg from "../../assets/food9.png"; 

const Explore = () => {
  const [protein, setProtein] = useState("fried");
  const [extras, setExtras] = useState([]);

  const toggleExtra = (item) => {
    setExtras((prev) =>
      prev.includes(item)
        ? prev.filter((e) => e !== item)
        : [...prev, item]
    );
  };

  return (
    <div className="food-details-wrapper">
      {/* LEFT IMAGE */}
      <div className="food-image">
        <img src={foodImg} alt="Jollof Rice with Fried Chicken" />
      </div>

      {/* RIGHT CONTENT */}
      <div className="food-info">
        <button className="close-btn">✕</button>

        <h1>Jollof Rice with Fried Chicken</h1>
        <p className="price">₦2,800</p>

        <p className="description">
          Our signature Jollof rice, cooked to perfection with aromatic spices,
          served with juicy, golden-fried chicken. A classic Nigerian comfort
          food, rich in flavor and satisfying. Perfect for a quick lunch or a
          hearty dinner.
        </p>

        <div className="tags">
          <span>🔥 Mildly spicy</span>
          <span>🥗 Vegetarian option available</span>
          <span className="link">View Allergies</span>
        </div>

        {/* PROTEIN */}
        <h3>Choose Your Protein</h3>
        <div className="options">
          <label>
            <input
              type="radio"
              name="protein"
              checked={protein === "fried"}
              onChange={() => setProtein("fried")}
            />
            Fried Chicken <span>(Default)</span>
          </label>

          <label>
            <input
              type="radio"
              name="protein"
              checked={protein === "fish"}
              onChange={() => setProtein("fish")}
            />
            Grilled Fish <span>+₦500</span>
          </label>

          <label>
            <input
              type="radio"
              name="protein"
              checked={protein === "beef"}
              onChange={() => setProtein("beef")}
            />
            Beef <span>+₦700</span>
          </label>
        </div>

        {/* EXTRAS */}
        <h3>Extra Sides (Optional)</h3>
        <div className="options">
          <label>
            <input
              type="checkbox"
              onChange={() => toggleExtra("plantain")}
            />
            Fried Plantain <span>+₦700</span>
          </label>

          <label>
            <input
              type="checkbox"
              onChange={() => toggleExtra("coleslaw")}
            />
            Coleslaw <span>+₦500</span>
          </label>

          <label>
            <input
              type="checkbox"
              onChange={() => toggleExtra("pepper")}
            />
            Extra Pepper Sauce <span>+₦300</span>
          </label>
        </div>

        {/* NOTES */}
        <h3>Special Instructions</h3>
        <textarea placeholder="E.g no onion, food is too spicy, food is too hot..." />

        <button className="add-cart-btn">Add to Cart</button>
      </div>
    </div>
  );
};

export default Explore;