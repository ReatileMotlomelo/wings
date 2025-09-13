import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";
import "./Reports.css";

const Reports = () => {
  const [inventory, setInventory] = useState({});
  const [sales, setSales] = useState({});
  const [customers, setCustomers] = useState({});
  const [productList, setProductList] = useState([]);
  const token = localStorage.getItem("token");

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const invRes = await axios.get("http://localhost:5000/api/reports/inventory", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const salesRes = await axios.get("http://localhost:5000/api/reports/sales", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const custRes = await axios.get("http://localhost:5000/api/reports/customers", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const prodRes = await axios.get("http://localhost:5000/api/products", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setInventory(invRes.data);
        setSales(salesRes.data);
        setCustomers(custRes.data);
        setProductList(prodRes.data);
      } catch (err) {
        console.error("Error fetching reports", err);
      }
    };

    fetchReports();
  }, [token]);

  return (
    <div className="reports-dashboard">
      <h2>📊 Reports Dashboard</h2>

      <div className="reports-cards">
        {/* Inventory Card */}
        <div className="report-card">
          <h3>Inventory Summary</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={[
              { name: "Total Products", value: inventory.totalProducts || 0 },
              { name: "Low Stock", value: inventory.lowStock || 0 },
              { name: "Stock Value", value: inventory.totalStockValue || 0 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#4caf50" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="inventory-table">
            <h4>Products List</h4>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Qty</th>
                  </tr>
                </thead>
                <tbody>
                  {productList.map((p) => (
                    <tr key={p.id}>
                      <td>{p.name}</td>
                      <td>{p.category}</td>
                      <td>M{p.price}</td>
                      <td>{p.quantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sales Card */}
        <div className="report-card">
          <h3>Sales Summary</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={[
                  { name: "Total Sales", value: sales.totalSales || 0 },
                  { name: "Total Orders", value: sales.totalOrders || 0 },
                ]}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {COLORS.map((color, index) => (
                  <Cell key={index} fill={color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Customer Card */}
        <div className="report-card">
          <h3>Customer Summary</h3>
          <div className="customer-summary">
            <p>Total Customers:</p>
            <span>{customers.totalCustomers || 0}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
