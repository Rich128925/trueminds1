import React from "react";
import "./Cart.css";
import { cartItems } from '../../assets/assets'

const Cart = () => {
  

  return (
    <div className="cart-page">
      <h2 className="cart-title">Your Cart</h2>

      <div className="cart-container">
        {cartItems.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div className="cart-info">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </div>

            <div className="cart-quantity">
              <button>+</button>
              <span>{item.quantity}</span>
              <button>-</button>
            </div>

            <div className="cart-price">₦{item.price.toLocaleString()}</div>

            <button className="cart-remove">×</button>
          </div>
        ))}

        <p className="cart-add-more">
          + Add more items from Chuks Kitchen
        </p>
      </div>
    </div>
  );
};

export default Cart;