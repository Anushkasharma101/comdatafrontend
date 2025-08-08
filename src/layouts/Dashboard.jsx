import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/api/products")
      .then((res) => setProducts(res.data))
      .catch(console.error);
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h1>Dashboard — Product List</h1>

      {/* Existing Add Product Button */}
      <button
        onClick={() => navigate("/products/new")}
        style={{
          marginRight: 10,
          padding: "8px 16px",
          background: "#1976d2",
          color: "white",
          border: "none",
          borderRadius: 4,
          cursor: "pointer",
        }}
      >
        + Add Product
      </button>

      {/* NEW Inventory Button */}
      <button
        onClick={() => navigate("/inventory")}
        style={{
          marginRight: 10,
          padding: "8px 16px",
          background: "#388e3c",
          color: "white",
          border: "none",
          borderRadius: 4,
          cursor: "pointer",
        }}
      >
        Inventory
      </button>

      {/* NEW Low Stock Inventory Button */}
      <button
        onClick={() => navigate("/inventory/low-stock")}
        style={{
          padding: "8px 16px",
          background: "#fbc02d",
          color: "white",
          border: "none",
          borderRadius: 4,
          cursor: "pointer",
        }}
      >
        Low Stock Inventory
      </button>

      {/* Product Table */}
      <table
        style={{ width: "100%", marginTop: 20, borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th style={{ textAlign: "center" }}>SKU</th>
            <th style={{ textAlign: "center" }}>Name</th>
            <th style={{ textAlign: "center" }}>Price</th>
            <th style={{ textAlign: "center" }}>Quantity</th>
            <th style={{ textAlign: "center" }}>Supplier</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr
              key={p.id}
              style={{ cursor: "pointer" }}
              onClick={() => navigate(`/products/${p.id}`)}
            >
              <td style={{ textAlign: "center" }}>{p.sku}</td>
              <td style={{ textAlign: "center" }}>{p.name}</td>
              <td style={{ textAlign: "center" }}>
                ${Number(p.price).toFixed(2)}
              </td>
              <td style={{ textAlign: "center" }}>{p.quantity}</td>
              <td style={{ textAlign: "center" }}>{p.supplier}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
