import React, { useState } from "react";
import axios from "axios";
import "./AddProduct.css"; // We'll create a new CSS file for this component

const AddProduct = ({ refreshProducts }) => {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    quantity: "",
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(file ? URL.createObjectURL(file) : null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    const formData = new FormData();
    Object.keys(product).forEach((key) => formData.append(key, product[key].trim()));
    if (image) formData.append("image", image);

    try {
      await axios.post("http://localhost:5000/api/products/add", formData, {
        headers: { "Content-Type": "multipart/form-data", Authorization: `Bearer ${token}` },
      });
      setMessage("✅ Product added successfully!");
      setProduct({ name: "", description: "", category: "", price: "", quantity: "" });
      setImage(null);
      setPreview(null);
      refreshProducts();
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to add product");
    }
  };

  return (
    <div className="add-product-container">
      <div className="add-product-card">
        <h2 className="card-title">Add New Product</h2>

        <form onSubmit={handleSubmit} className="add-product-form">
          <div className="form-group">
            <label>Name</label>
            <input type="text" name="name" value={product.name} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={product.description} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Category</label>
            <input type="text" name="category" value={product.category} onChange={handleChange} />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Price (M)</label>
              <input type="number" name="price" value={product.price} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Quantity</label>
              <input type="number" name="quantity" value={product.quantity} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group">
            <label>Product Image</label>
            <input type="file" accept="image/*" onChange={handleImage} />
            {preview && <img src={preview} alt="Preview" className="image-preview" />}
          </div>

          <button type="submit" className="submit-btn">Add Product</button>
          {message && <p className="message">{message}</p>}
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
