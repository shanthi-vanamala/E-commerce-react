import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import './App.css';
function App() {
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("home");

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div>
      {/* <Navbar setPage={setPage} />   ✅ FIX HERE */}
      <Navbar setPage={setPage} cart={cart} />

      {page === "home" && <Home addToCart={addToCart} />}
      {/* {page === "cart" && <Cart cart={cart} />} */}
      {page === "cart" && <Cart cart={cart} setCart={setCart} />}

      <Footer />
    </div>
  );
}

export default App;