import React, { useState } from "react";
import "./Account.css";

const Account = () => {
  const [method, setMethod] = useState("card");

  return (
    <div className="payment-page">
      <div className="payment-card">
        <h2>Payment</h2>
        <hr />

        <p className="pay-with">Pay With:</p>

        <div className="payment-methods">
          <label>
            <input
              type="radio"
              name="payment"
              checked={method === "card"}
              onChange={() => setMethod("card")}
            />
            Card
          </label>

          <label>
            <input
              type="radio"
              name="payment"
              checked={method === "bank"}
              onChange={() => setMethod("bank")}
            />
            Bank
          </label>

          <label>
            <input
              type="radio"
              name="payment"
              checked={method === "transfer"}
              onChange={() => setMethod("transfer")}
            />
            Transfer
          </label>
        </div>

        {method === "card" && (
          <>
            <div className="input-group">
              <label>Card Number</label>
              <input type="text" placeholder="1234 5678 9101 1121" />
            </div>

            <div className="row">
              <div className="input-group">
                <label>Expiration Date</label>
                <input type="text" placeholder="MM/YY" />
              </div>

              <div className="input-group">
                <label>CVV</label>
                <input type="text" placeholder="123" />
              </div>
            </div>

            <div className="save-card">
              <input type="checkbox" />
              <span>Save card details</span>
            </div>
          </>
        )}

        <button className="pay-btn">Pay ₦9,900</button>

        <p className="privacy">
          Your personal data will be used to process your order, support your
          experience throughout this website, and for other purposes described
          in our privacy policy.
        </p>
      </div>
    </div>
  );
};

export default Account;