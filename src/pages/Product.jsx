import React, { useState } from "react";
import { useParams } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

export default function Product() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const { addToCart } = useCart();

  // Estados para talla y color
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");

  if (!product) return <p>Producto no encontrado</p>;

  const handleAddToCart = () => {
    if (!size || !color) {
      alert("Por favor selecciona una talla y un color");
      return;
    }
    addToCart({ ...product, size, color });
  };

  return (
    <main style={{ maxWidth: 600, margin: "2rem auto" }}>
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "80%", borderRadius: 12, objectFit: "cover" }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          marginTop: "1rem",
        }}
      >
        <h1 style={{ margin: 0 }}>{product.name}</h1>
        <p style={{ margin: 0, fontSize: "1rem", color: "#555" }}>
          {product.description}
        </p>
        <p style={{ margin: 0, fontWeight: "700", fontSize: "1.3rem" }}>
          ${product.price.toFixed(2)}
        </p>
      </div>

      {/* Selector de Talla */}
      <div style={{ marginTop: "1rem" }}>
        <label style={{ fontWeight: "bold" }}>Talla:</label>
        <select
          value={size}
          onChange={(e) => setSize(e.target.value)}
          style={{
            marginLeft: "10px",
            padding: "5px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        >
          <option value="">Selecciona</option>
          <option value="S">S</option>
          <option value="M">M</option>
          <option value="L">L</option>
          <option value="XL">XL</option>
        </select>
      </div>

      {/* Selector de Color */}
      <div style={{ marginTop: "1rem" }}>
        <label style={{ fontWeight: "bold" }}>Color:</label>
        <select
          value={color}
          onChange={(e) => setColor(e.target.value)}
          style={{
            marginLeft: "10px",
            padding: "5px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        >
          <option value="">Selecciona</option>
          <option value="Blanco">Blanco</option>
          <option value="Negro">Negro</option>
          <option value="Azul">Azul</option>
          <option value="Rojo">Rojo</option>
        </select>
      </div>

      <button
        onClick={handleAddToCart}
        style={{
          margin: "35px 0",
          padding: "15px 20px",
          backgroundColor: "#ec8728",
          color: "white",
          border: "none",
          borderRadius: 10,
          cursor: "pointer",
          fontWeight: "500",
          transition: "background-color 0.3s ease",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.backgroundColor = "#c46b1f")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.backgroundColor = "#ec8728")
        }
      >
        Agregar al carrito
      </button>
    </main>
  );
}
