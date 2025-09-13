import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";
import "./CustomerDashboard.css";

const CustomerDashboard = () => {
  const [customers, setCustomers] = useState([]);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    notes: "",
  });
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/customers", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCustomers(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddCustomer = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:5000/api/customers/add",
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage("✅ Customer added successfully!");
      setFormData({ name: "", email: "", contact: "", notes: "" });
      fetchCustomers();
    } catch (err) {
      console.log(err);
      setMessage("❌ Failed to add customer");
    }
  };

  const handleEdit = (customer) => {
    setEditingCustomer(customer);
    setFormData({
      name: customer.name,
      email: customer.email,
      contact: customer.contact,
      notes: customer.notes,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdateCustomer = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:5000/api/customers/update/${editingCustomer.id}`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage("✅ Customer updated successfully!");
      setEditingCustomer(null);
      setFormData({ name: "", email: "", contact: "", notes: "" });
      fetchCustomers();
    } catch (err) {
      console.log(err);
      setMessage("❌ Failed to update customer");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this customer?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/customers/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("✅ Customer deleted successfully!");
      fetchCustomers();
    } catch (err) {
      console.log(err);
      setMessage("❌ Failed to delete customer");
    }
  };

  return (
    <div className="customer-dashboard">
      <h2>Customer Management</h2>

      <div className="customer-container">
        {/* Add/Edit Customer Form */}
        <div className="customer-form-card">
          <h3>{editingCustomer ? "Edit Customer" : "Add Customer"}</h3>
          <form onSubmit={editingCustomer ? handleUpdateCustomer : handleAddCustomer}>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="contact"
              placeholder="Contact"
              value={formData.contact}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="notes"
              placeholder="Notes (optional)"
              value={formData.notes}
              onChange={handleChange}
            />
            <button type="submit" className="submit-btn">
              {editingCustomer ? "Update Customer" : "Add Customer"}
            </button>
            {message && <p className="message">{message}</p>}
          </form>
        </div>

        {/* Customer List */}
        <div className="customer-list-card">
          <h3>Customers List</h3>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Contact</th>
                  <th>Notes</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c) => (
                  <tr key={c.id}>
                    <td>{c.name}</td>
                    <td>{c.email}</td>
                    <td>{c.contact}</td>
                    <td>{c.notes || "-"}</td>
                    <td className="actions">
                      <button onClick={() => handleEdit(c)} title="Edit">
                        <FaEdit />
                      </button>
                      <button onClick={() => handleDelete(c.id)} title="Delete">
                        <FaTrash />
                      </button>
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

export default CustomerDashboard;
