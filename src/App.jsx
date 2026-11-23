import { Routes, Route } from "react-router-dom";
import { useState } from "react";


import Navbar from "./components/navbar";
import Home from "./pages/Home";
import Roastery from "./pages/Roastery";
import Reserve from "./pages/Reserve";
import Cart from "./pages/Cart";
import Shop from "./pages/Shop";
import Checkout from "./pages/Checkout";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Account from "./pages/Account";
import OrderSuccess from "./pages/OrderSuccess";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

function App() {
  const [cart, setCart] = useState([]);

  const clearCart = () => {
  setCart([]);
};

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
  path="/checkout"
  element={<Checkout cart={cart} clearCart={clearCart} />}
/>

<Route path="/register" element={<Register />} />

<Route path="/login" element={<Login />} />

<Route path="/account" element={<Account />} />

<Route path="/order-success" element={<OrderSuccess />} />

<Route path="/forgot-password" element={<ForgotPassword />} />

<Route
  path="/reset-password/:uid/:token"
  element={<ResetPassword />}
/>
  </Routes>
    </main>
  );
}

export default App;