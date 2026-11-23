import { useState, useEffect } from "react";
import Footer from "../components/footer";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";


function Checkout({ cart, clearCart }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
  fullName: "",
  email: "",
  address: "",
  city: "",
  postalCode: "",
});


useEffect(() => {
  const loadUser = async () => {
    try {
      const response = await fetch(
        "http://localhost:8000/api/accounts/profile/",
        { credentials: "include" }
      );

      if (!response.ok) {
        return; // Guest checkout
      }

      const data = await response.json();

      setFormData((prev) => ({
        ...prev,
        fullName: data.fullName || prev.fullName,
        email: data.email || prev.email,
        address: data.address || prev.address,
        city: data.city || prev.city,
        postalCode: data.postalCode || prev.postalCode,
      }));
    } catch (error) {
      console.error("Could not load profile:", error);
    }
  };

  loadUser();
}, []);

const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData({
    ...formData,
    [name]: value,
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();

  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const order = {
    customer: formData,
    items: cart,
  };

  try {
    // 1. CSRF-Cookie von Django holen
    await fetch("http://localhost:8000/api/csrf/", {
      credentials: "include",
    });

    // 2. CSRF-Token aus dem Cookie lesen
    const csrfToken = document.cookie
      .split("; ")
      .find((row) => row.startsWith("csrftoken="))
      ?.split("=")[1];

    // 3. Bestellung an Django schicken
    const response = await fetch(
      "http://localhost:8000/api/orders/",
      {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": csrfToken || "",
        },
        body: JSON.stringify(order),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Something went wrong");
    }

    clearCart();

    navigate("/order-success", {
      replace: true,
      state: { orderId: data.order_id },
    });

  } catch (error) {
    console.error("Checkout error:", error);
    alert(error.message);
  }
};

  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      <div className="flex-1 px-6 pt-32 pb-40">
        <div className="mx-auto max-w-3xl">
        <div className="text-center">
        <p className="font-mono text-xs tracking-[0.35em] text-neutral-500">
            CHECKOUT
        </p>

        <h1 className="mt-6 text-3xl font-light lg:text-4xl">
            Complete your order.
        </h1>

        <p className="mx-auto mt-8 max-w-xl text-sm leading-7 text-neutral-400 lg:text-base lg:leading-8">
            Complete your details below and we'll prepare your order for pickup or delivery.
        </p>
        </div>

        <div className="mt-16 border-t border-neutral-800 pt-8">
  <h2 className="mb-6 text-xl font-light">
    Order Summary
  </h2>

  {cart.map((item) => (
    <div
      key={item.id}
      className="mb-4 flex justify-between text-sm text-neutral-400"
    >
      <span>
        {item.name} × {item.quantity}
      </span>

      <span>
        €{(item.price * item.quantity).toFixed(2)}
      </span>
    </div>
  ))}

    <div className="mt-8 flex justify-between border-t border-neutral-800 pt-6 text-white">
      <span>Total</span>

      <span>
        €
        {cart
          .reduce(
            (total, item) => total + item.price * item.quantity,
            0
          )
          .toFixed(2)}
      </span>
    </div>
  </div>
 

 

          <form onSubmit={handleSubmit} className="mt-16 space-y-6">
                      <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Full Name"
            required
            className="w-full border border-neutral-800 bg-transparent px-5 py-4 text-white placeholder-neutral-600 focus:border-white focus:outline-none"
          />

                    <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email Adress"
          required
          className="w-full border border-neutral-800 bg-transparent px-5 py-4 text-white placeholder-neutral-600 focus:border-white focus:outline-none"
        />

            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Street Address"
              required
              className="w-full border border-neutral-800 bg-transparent px-5 py-4 text-white placeholder-neutral-600 focus:border-white focus:outline-none"
            />

            <div className="grid gap-6 md:grid-cols-2">
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="City"
              required
              className="w-full border border-neutral-800 bg-transparent px-5 py-4 text-white placeholder-neutral-600 focus:border-white focus:outline-none"
            />

            <input
              type="text"
              name="postalCode"
              value={formData.postalCode}
              onChange={handleChange}
              placeholder="Postal Code"
              required
              className="w-full border border-neutral-800 bg-transparent px-5 py-4 text-white placeholder-neutral-600 focus:border-white focus:outline-none"
            />
          </div>
        

            <button
              type="submit"
              className="mt-6 w-full border border-white px-8 py-4 font-mono text-sm tracking-[0.25em] transition-all duration-300 hover:bg-white hover:text-black"
            >
              PLACE ORDER
            </button>

            <div className="mt-5 text-center">
            <p className="text-sm text-gray-400">
              Already have an account?{" "}
              <Link
                to="/login?redirect=/checkout"
                className="text-white underline underline-offset-4 hover:text-gray-300"
              >
                Log in
              </Link>
            </p>
          </div>
          </form>
        </div>
      </div>

      <Footer />
    </main>
  );
}

export default Checkout;