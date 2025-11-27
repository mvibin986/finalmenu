import { useEffect, useState } from "react";
import API from "../api/axios";

export default function ProductPage() {
  const [products, setProducts] = useState([]);
  const role = localStorage.getItem("role"); // admin or user
  const [form, setForm] = useState({ name: "", price: "", category: "" });

  const fetchProducts = async () => {
    const res = await API.get("/products");
    setProducts(res.data);
  };

  const addProduct = async () => {
    await API.post("/products", form);
    fetchProducts();
  };

  const updateProduct = async (id) => {
    await API.put(`/products/${id}`, form);
    fetchProducts();
  };

  const deleteProduct = async (id) => {
    await API.delete(`/products/${id}`);
    fetchProducts();
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Products</h2>

      {/* ADMIN ONLY SECTION */}
      {role === "admin" && (
        <>
          <h3>Add / Update Product</h3>
          <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Price" onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <input placeholder="Category" onChange={(e) => setForm({ ...form, category: e.target.value })} />
          <button onClick={addProduct}>Add Product</button>
        </>
      )}

      <h3>Products List</h3>

      {products.map((p) => (
        <div key={p.id} style={{ marginBottom: 10 }}>
          <b>{p.name}</b> - ₹{p.price} - {p.category}

          {/* ADMIN ONLY CONTROLS */}
          {role === "admin" && (
            <>
              <button onClick={() => updateProduct(p.id)}>Update</button>
              <button onClick={() => deleteProduct(p.id)}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
