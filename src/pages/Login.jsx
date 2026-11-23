
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../components/footer";

function Login() {
  const navigate = useNavigate();
  const redirect = new URLSearchParams(window.location.search).get("redirect");

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // CSRF-Cookie holen
      const csrfResponse = await fetch(
        "http://localhost:8000/api/csrf/",
        { credentials: "include" }
      );

      if (!csrfResponse.ok) {
        throw new Error("Could not connect to server.");
      }

      const csrfToken = document.cookie
        .split("; ")
        .find((row) => row.startsWith("csrftoken="))
        ?.split("=")[1];

      // Login-Anfrage an Django schicken
      const response = await fetch(
        "http://localhost:8000/api/accounts/login/",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": csrfToken || "",
          },
          body: JSON.stringify(formData),
        }
      );

      const text = await response.text();

      console.log("Status:", response.status);
      console.log("Django response:", text);

      const data = JSON.parse(text);

      if (!response.ok) {
        throw new Error(data.error || "Login failed.");
      }

      // Nach erfolgreichem Login weiterleiten
      navigate(redirect === "/checkout" ? "/checkout" : "/account");

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      <div className="flex-1 px-6 pt-32 pb-40">
        <div className="mx-auto max-w-md">
          <div className="text-center">
            <p className="font-mono text-xs tracking-[0.35em] text-neutral-500">
              WELCOME BACK
            </p>

            <h1 className="mt-6 text-3xl font-light lg:text-4xl">
              Log in to your account.
            </h1>

            <p className="mt-6 text-sm text-neutral-400">
              Enter your details to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-12 space-y-6">
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Username"
              autoComplete="username"
              required
              className="w-full border border-neutral-800 bg-transparent px-5 py-4 text-white placeholder-neutral-600 focus:border-white focus:outline-none"
            />

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              autoComplete="current-password"
              required
              className="w-full border border-neutral-800 bg-transparent px-5 py-4 text-white placeholder-neutral-600 focus:border-white focus:outline-none"
            />

            <div className="text-right">

            <Link
                to="/forgot-password"
                className="text-xs text-neutral-400 transition hover:text-white"
            >
                Forgot Password?
            </Link>
            </div>

            {error && (
              <p className="text-sm text-red-400">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full border border-white px-8 py-4 font-mono text-sm tracking-[0.25em] transition-all duration-300 hover:bg-white hover:text-black disabled:opacity-50"
            >
              {loading ? "LOGGING IN..." : "LOG IN"}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-neutral-400">
            Don't have an account?{" "}
            <Link to="/register" className="text-white underline">
              Register
            </Link>
          </p>
        </div>
      </div>

      <Footer />
    </main>
  );
}

export default Login;
