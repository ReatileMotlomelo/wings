import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    quantity: "",
    imageFile: null,
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.get("http://localhost:5000/api/products", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(
        res.data.map((p) => ({
          ...p,
          price: Number(p.price),
          quantity: Number(p.quantity),
        }))
      );
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, imageFile: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const data = new FormData();
    data.append("name", formData.name.trim());
    data.append("description", formData.description.trim());
    data.append("category", formData.category.trim());
    data.append("price", formData.price);
    data.append("quantity", formData.quantity);
    if (formData.imageFile) data.append("image", formData.imageFile);

    try {
      await axios.post("http://localhost:5000/api/products/add", data, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });
      setMessage("✅ Product added successfully!");
      resetForm();
      fetchProducts();
    } catch (err) {
      setMessage("❌ Failed to add product");
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      category: product.category,
      price: product.price,
      quantity: product.quantity,
      imageFile: null,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    if (!editingProduct) return;
    const token = localStorage.getItem("token");
    const data = new FormData();
    data.append("name", formData.name.trim());
    data.append("description", formData.description.trim());
    data.append("category", formData.category.trim());
    data.append("price", formData.price);
    data.append("quantity", formData.quantity);
    if (formData.imageFile) data.append("image", formData.imageFile);

    try {
      await axios.put(
        `http://localhost:5000/api/products/update/${editingProduct.id}`,
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setMessage("✅ Product updated successfully!");
      setEditingProduct(null);
      resetForm();
      fetchProducts();
    } catch (err) {
      setMessage("❌ Failed to update product");
    }
  };

  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");
    if (!window.confirm("Delete this product permanently?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/products/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("🗑️ Product deleted successfully!");
      fetchProducts();
    } catch (err) {
      setMessage("❌ Failed to delete product");
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      category: "",
      price: "",
      quantity: "",
      imageFile: null,
    });
    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput) fileInput.value = null;
  };

  return (
    <div className="dashboard-new">
      <h2 className="dashboard-new-title">🌿 Wings Cafe Inventory</h2>

      {/* Products List as Cards */}
      <div className="products-cards">
        {products.map((p) => (
          <div key={p.id} className={`product-card ${p.quantity <= 5 ? "low-stock" : ""}`}>
            {p.image ? (
              <img src={`http://localhost:5000${p.image}`} alt={p.name} className="product-image" />
            ) : (
              <div className="no-image">No Image</div>
            )}
            <div className="product-info">
              <h3>{p.name}</h3>
              <p><strong>Category:</strong> {p.category}</p>
              <p><strong>Price:</strong> LSL{p.price}</p>
              <p><strong>Quantity:</strong> {p.quantity}</p>
            </div>
            <div className="product-actions">
              <button onClick={() => handleEdit(p)} className="btn-edit">Edit</button>
              <button onClick={() => handleDelete(p.id)} className="btn-delete">Delete</button>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Product Form */}
      <div className="form-section-new">
        <h3>{editingProduct ? "✏️ Edit Product" : "➕ Add Product"}</h3>
        <form onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct} className="product-form-new">
          <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
          <input type="text" name="description" placeholder="Description" value={formData.description} onChange={handleChange} />
          <input type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange} />
          <input type="number" name="price" placeholder="Price" value={formData.price} onChange={handleChange} required />
          <input type="number" name="quantity" placeholder="Quantity" value={formData.quantity} onChange={handleChange} required />
          <input type="file" accept="image/*" onChange={handleChange} />
          <div className="form-buttons">
            <button type="submit" className="btn-primary">{editingProduct ? "Update" : "Add"}</button>
            {editingProduct && <button type="button" className="btn-cancel" onClick={resetForm}>Cancel</button>}
          </div>
        </form>
        {message && <p className="form-message">{message}</p>}
      </div>
    </div>
  );
};

export default Dashboard;
