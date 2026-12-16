
import React, { useState, useContext } from "react";
import api from "../api";

import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const SellActionWindow = ({ uid }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const { closeSellWindow } = useContext(GeneralContext);

  const handleSellClick = async () => {
    const qty = Number(stockQuantity);
    const price = Number(stockPrice);

    if (!Number.isInteger(qty) || qty <= 0) {
      alert("Enter a valid quantity.");
      return;
    }

    if (!Number.isFinite(price) || price <= 0) {
      alert("Enter a valid selling price.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await api.post("/sellOrder", {
        name: uid,
        qty,
        price,
      });

      alert(response.data.message || "Sell order completed successfully.");
      closeSellWindow();
    } catch (error) {
      console.error(
        "Sell order error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Failed to sell shares."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container" id="buy-window">
      <div className="regular-order">
        <h3>Sell {uid}</h3>

        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              min="1"
              step="1"
              value={stockQuantity}
              onChange={(e) => setStockQuantity(e.target.value)}
            />
          </fieldset>

          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              min="0.01"
              step="0.05"
              value={stockPrice}
              onChange={(e) => setStockPrice(e.target.value)}
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>
          Sale value: ₹
          {(Number(stockQuantity) * Number(stockPrice)).toFixed(2)}
        </span>

        <div>
          <button
            type="button"
            className="btn btn-blue"
            onClick={handleSellClick}
            disabled={submitting}
          >
            {submitting ? "Selling..." : "Sell"}
          </button>

          <button
            type="button"
            className="btn btn-grey"
            onClick={closeSellWindow}
            disabled={submitting}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default SellActionWindow;
