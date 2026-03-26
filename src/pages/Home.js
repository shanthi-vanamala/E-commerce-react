import React from "react";
import ProductCard from "../components/ProductCard";
import products from "../data/Products";

function Home({ addToCart }) {
  return (
    <div style={{ paddingTop: "80px" }}> {/* space for fixed navbar */}

      {/* Hero/Banner Image */}
      <div style={{ width: "100%", marginBottom: "20px" }}>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIkBDxGI7CnvqC4PfGhJH66OoLGMhZoDujPQ&s"
          alt="Electronic Gadgets"
          style={{
            width: "100%",
            maxHeight: "400px",
            height: "auto",      // ✅ increased from 350px to 500px
            objectFit: "cover",
            borderRadius: "10px",
          }}
        />
      </div>

      <h2 style={{ marginLeft: "20px" }}>Home</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
          padding: "20px"
        }}
      >
        {products.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;