
import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import "./Orders.css";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/allOrders");

      if (!Array.isArray(response.data)) {
        throw new Error("Invalid orders response from server.");
      }

      setOrders(response.data);
    } catch (err) {
      console.error(
        "Error fetching orders:",
        err.response?.data || err.message
      );

      setError("Unable to load orders. Please check your backend.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  if (loading) {
    return (
      <div className="orders">
        <p>Loading orders...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders">
        <div className="orders-message">
          <p>{error}</p>
          <button
            type="button"
            className="btn"
            onClick={fetchOrders}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="orders">
      <div className="orders-header">
        <h3>Order History</h3>

        <button
          type="button"
          className="btn orders-refresh"
          onClick={fetchOrders}
          disabled={loading}
        >
          Refresh
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="no-orders">
          <p>You haven't placed any orders yet.</p>

          <Link to="/" className="btn">
            Get started
          </Link>
        </div>
      ) : (
        <div className="orders-table-container">
          <p className="orders-count">
            Total orders: {orders.length}
          </p>

          <table className="orders-table">
            <thead>
              <tr>
                <th>Stock</th>
                <th>Quantity</th>
                <th>Price (₹)</th>
                <th>Mode</th>
                <th>Total (₹)</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => {
                const quantity = Number(order.qty);
                const price = Number(order.price);
                const isBuy = order.mode === "BUY";

                return (
                  <tr key={order._id}>
                    <td>{order.name}</td>
                    <td>{quantity}</td>
                    <td>
                      {Number.isFinite(price)
                        ? price.toFixed(2)
                        : "—"}
                    </td>

                    <td>
                      <span
                        className={
                          isBuy ? "order-buy" : "order-sell"
                        }
                      >
                        {order.mode}
                      </span>
                    </td>

                    <td>
                      {Number.isFinite(quantity * price)
                        ? (quantity * price).toFixed(2)
                        : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Orders;
