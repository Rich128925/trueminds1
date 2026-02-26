import React from "react";
import "./Layout.css";
import { food_menu } from "../../assets/assets";

const Layout = () => {
  return (
    <section className="categories">
      <h2>Chef's Specials</h2>

      <div className="categories-grid">
        {food_menu.map((item) => (
          <div className="category-card" key={item._id}>
            <div className="category-image">
              <img src={item.image} alt={item.name} />
            </div>

            <div className="category-content">
              <h3 className="category-title">{item.name}</h3>
              <p className="category-desc">{item.description}</p>

              <div className="category-footer">
                <span className="category-price">₦{item.price.toLocaleString()}</span>
                <button className="add-btn">Add to cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Layout;