import React from "react";

function ProductCard({ product, addToCart }) {
  return (
    <div
      className="product-card"   // ✅ Card container class
      style={{
        border: "1px solid #ddd",
        padding: "15px",
        borderRadius: "10px",
        textAlign: "center",
        background: "#fff",
        fontSize: "15px",
        transition: "transform 0.3s", // smooth transition
      }}
    >
      <img
        className="product-image"   // ✅ Image class
        src={product.image}
        alt={product.name}
        style={{
          width: "100%",
          height: "150px",
          objectFit: "cover",
          borderRadius: "8px",
          transition: "transform 0.3s", // smooth hover
        }}
      />

      <h3 style={{ margin: "8px 0", fontSize: "15px" }}>{product.name}</h3>
      <p style={{ margin: "5px 0", fontSize: "14px" }}>₹{product.price}</p>

      <button
        onClick={() => addToCart(product)}
        style={{
          backgroundColor: "blue",
          color: "white",
          border: "none",
          padding: "8px 12px",
          borderRadius: "5px",
          cursor: "pointer",
          fontSize: "14px",
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;