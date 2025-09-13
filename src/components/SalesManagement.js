import React, { useState, useEffect } from "react";
import axios from "axios";
import "./SalesManagement.css";

const SalesManagement = () => {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [customer, setCustomer] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchProducts();
    fetchSales();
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

  const fetchSales = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.get("http://localhost:5000/api/sales", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSales(res.data.reverse());
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    if (!selectedProduct || !quantity) {
      setMessage("⚠️ Select product and enter quantity");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/sales/add",
        { productId: selectedProduct, quantity, customer },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage("✅ Sale recorded successfully");
      setSelectedProduct("");
      setQuantity("");
      setCustomer("");
      fetchSales();
      fetchProducts();
    } catch (err) {
      console.error(err.response?.data || err.message);
      setMessage("❌ Failed to record sale");
    }
  };

  return (
    <div className="sales-dashboard">
      <h2>Sales Management</h2>

      <div className="sales-container">
        {/* Sale Form Panel */}
        <div className="sales-form-card">
          <h3>Record New Sale</h3>
          <form onSubmit={handleSaleSubmit}>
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
              <label>Customer</label>
              <input
                type="text"
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                placeholder="Optional"
              />
            </div>

            <button type="submit" className="submit-btn">
              Record Sale
            </button>
            {message && <p className="message">{message}</p>}
          </form>
        </div>

        {/* Sales History Panel */}
        <div className="sales-history-card">
          <h3>Sales History</h3>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Product</th>
                  <th>Customer</th>
                  <th>Quantity</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {sales.map((s) => (
                  <tr key={s.id}>
                    <td>{new Date(s.date).toLocaleString()}</td>
                    <td>{s.productName}</td>
                    <td>{s.customer || "-"}</td>
                    <td>{s.quantity}</td>
                    <td>
                      <span className="total-badge">M{s.totalAmount.toFixed(2)}</span>
                    </td>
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

export default SalesManagement;
