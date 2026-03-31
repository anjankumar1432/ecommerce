import React, { useState } from "react";
import axios from "axios";

function Admin() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const addProduct = async () => {
    try {
      await axios.post("http://localhost:5000/api/products", {
        name,
        price,
        description
      });

      alert("✅ Product Added!");
      setName("");
      setPrice("");
      setDescription("");
    } catch (error) {
      console.error(error);
      alert("❌ Error adding product");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Dashboard</h2>

      <input 
        placeholder="Product Name"
        value={name}
        onChange={e => setName(e.target.value)}
      /><br/><br/>

      <input 
        placeholder="Price"
        value={price}
        onChange={e => setPrice(e.target.value)}
      /><br/><br/>

      <input 
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      /><br/><br/>

      <button onClick={addProduct}>Add Product</button>
    </div>
  );
}

export default Admin;