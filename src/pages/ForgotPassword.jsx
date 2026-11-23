
import { useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/footer";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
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

      const response = await fetch(
        "http://localhost:8000/api/accounts/forgot-password/",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": csrfToken || "",
          },
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessage(data.message);
    } catch (err) {
      setError(err.message);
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
              ACCOUNT RECOVERY
            </p>

            <h1 className="mt-6 text-3xl font-light lg:text-4xl">
              Forgot your password?
            </h1>

            <p className="mt-6 text-sm leading-7 text-neutral-400">
              Enter your email address and we'll send you a link
              to reset your password.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-12 space-y-6">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              autoComplete="email"
              required
              className="w-full border border-neutral-800 bg-transparent px-5 py-4 text-white placeholder-neutral-600 focus:border-white focus:outline-none"
            />

            {error && (
              <p className="text-sm text-red-400">{error}</p>
            )}

            {message && (
              <p className="text-sm text-green-400">{message}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full border border-white px-8 py-4 font-mono text-sm tracking-[0.25em] transition-all duration-300 hover:bg-white hover:text-black disabled:opacity-50"
            >
              {loading ? "SENDING..." : "SEND RESET LINK"}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-neutral-400">
            Remember your password?{" "}
            <Link to="/login" className="text-white underline">
              Back to login
            </Link>
          </p>
        </div>
      </div>

      <Footer />
    </main>
  );
}

export default ForgotPassword;
