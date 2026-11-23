
import { useState } from "react";
import Footer from "../components/footer";

function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      await fetch("http://localhost:8000/api/csrf/", {
        credentials: "include",
      });

      const csrfToken = document.cookie
        .split("; ")
        .find((row) => row.startsWith("csrftoken="))
        ?.split("=")[1];

      const response = await fetch(
        "http://localhost:8000/api/accounts/register/",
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

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Registration failed.");
      }

      setMessage("Account created successfully! You can now log in.");
      setFormData({
        username: "",
        email: "",
        password: "",
      });
    } catch (error) {
      setMessage(error.message);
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
              CREATE ACCOUNT
            </p>

            <h1 className="mt-6 text-3xl font-light lg:text-4xl">
              Join our community.
            </h1>

            <p className="mt-6 text-sm text-neutral-400">
              Create your account to get started.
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
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              autoComplete="email"
              required
              className="w-full border border-neutral-800 bg-transparent px-5 py-4 text-white placeholder-neutral-600 focus:border-white focus:outline-none"
            />

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              autoComplete="new-password"
              required
              className="w-full border border-neutral-800 bg-transparent px-5 py-4 text-white placeholder-neutral-600 focus:border-white focus:outline-none"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full border border-white px-8 py-4 font-mono text-sm tracking-[0.25em] transition-all duration-300 hover:bg-white hover:text-black disabled:opacity-50"
            >
              {loading ? "CREATING ACCOUNT..." : "REGISTER"}
            </button>

            {message && (
              <p className="text-center text-sm text-neutral-300">
                {message}
              </p>
            )}
          </form>

          <p className="mt-8 text-center text-sm text-neutral-400">
            Already have an account?{" "}
            <a href="/login" className="text-white underline">
              Log in
            </a>
          </p>
        </div>
      </div>

      <Footer />
    </main>
  );
}

export default Register;
