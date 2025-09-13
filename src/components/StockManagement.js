import React, { useState, useEffect } from "react";
import axios from "axios";
import "./StockManagement.css";

const StockManagement = () => {
  const [products, setProducts] = useState([]);
  const [stockType, setStockType] = useState("in"); // "in" or "out"
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");
  const [stockTransactions, setStockTransactions] = useState([]);

  useEffect(() => {
    fetchProducts();
    fetchStock();
  }, []);

  const fetchProducts = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.get("http://localhost:5000/api/products", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchStock = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.get("http://localhost:5000/api/stock", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStockTransactions(res.data.reverse());
    } catch (err) {
      console.error(err);
    }
  };

  const handleStockSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    if (!selectedProduct || !quantity) {
      setMessage("⚠️ Please select a product and enter quantity");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/stock/record",
        {
          productId: selectedProduct,
          type: stockType,
          quantity,
          note,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage(`✅ Stock ${stockType === "in" ? "added" : "removed"} successfully`);
      setSelectedProduct("");
      setQuantity("");
      setNote("");
      fetchStock();
    } catch (err) {
      console.error(err.response?.data || err.message);
      setMessage("❌ Failed to record stock");
    }
  };

  return (
    <div className="stock-dashboard">
      <h2>Stock Management</h2>

      <div className="stock-container">
        {/* Stock Form Panel */}
        <div className="stock-form-card">
          <h3>Record Stock</h3>
          <form onSubmit={handleStockSubmit}>
            <div className="form-group">
              <label>Product</label>
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                required
              >
                <option value="">-- Select Product --</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} (Stock: {p.quantity})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Quantity</label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Note</label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Optional"
              />
            </div>

            <div className="form-group">
              <label>Type</label>
              <select value={stockType} onChange={(e) => setStockType(e.target.value)}>
                <option value="in">Stock In</option>
                <option value="out">Stock Out</option>
              </select>
            </div>

            <button type="submit" className="submit-btn">
              {stockType === "in" ? "Add Stock" : "Remove Stock"}
            </button>
            {message && <p className="message">{message}</p>}
          </form>
        </div>

        {/* Stock Transactions Panel */}
        <div className="stock-history-card">
          <h3>Stock Transactions</h3>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Product</th>
                  <th>Type</th>
                  <th>Quantity</th>
                  <th>Note</th>
                </tr>
              </thead>
              <tbody>
                {stockTransactions.map((s) => (
                  <tr key={s.id}>
                    <td>{new Date(s.date).toLocaleString()}</td>
                    <td>{s.productName}</td>
                    <td>
                      <span className={`badge ${s.type === "in" ? "in" : "out"}`}>
                        {s.type === "in" ? "Stock In" : "Stock Out"}
                      </span>
                    </td>
                    <td>{s.quantity}</td>
                    <td>{s.note || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockManagement;
