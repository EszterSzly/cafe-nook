import { Routes, Route } from "react-router-dom";
import { useState } from "react";


import Navbar from "./components/navbar";
import Home from "./pages/Home";
import Roastery from "./pages/Roastery";
import Reserve from "./pages/Reserve";
import Cart from "./pages/Cart";
import Shop from "./pages/Shop";
import Checkout from "./pages/Checkout";

function App() {
  const [cart, setCart] = useState([]);

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar cart={cart} />

      <Routes>
  <Route path="/" element={<Home />} />

  <Route
    path="/roastery"
    element={
      <Roastery
        cart={cart}
        setCart={setCart}
      />
    }
  />

    <Route path="/reserve" element={<Reserve />} />

    <Route
      path="/shop"
      element={
        <Shop
          cart={cart}
          setCart={setCart}
        />
      }
    />

    <Route
      path="/cart"
      element={
        <Cart
          cart={cart}
          setCart={setCart}
        />
      }
    />

    <Route
  path="/cart"
  element={
    <Cart
      cart={cart}
      setCart={setCart}
    />
  }
/>

<Route path="/checkout" element={<Checkout />} />

  </Routes>
    </main>
  );
}

export default App;