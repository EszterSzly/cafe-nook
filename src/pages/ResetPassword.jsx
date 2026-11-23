
import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import Footer from "../components/footer";

function ResetPassword() {
  const { uid, token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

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
        "http://localhost:8000/api/accounts/reset-password/",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": csrfToken || "",
          },
          body: JSON.stringify({
            uid,
            token,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Password reset failed.");
      }

      setSuccess(true);
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      <div className="flex-1 px-6 pt-32 pb-40">
        <div className="mx-auto max-w-md text-center">
          <p className="font-mono text-xs tracking-[0.35em] text-neutral-500">
            ACCOUNT RECOVERY
          </p>

          <h1 className="mt-6 text-3xl font-light">
            Reset Password
          </h1>

          {success ? (
            <div className="mt-10">
              <p className="text-sm text-neutral-400">
                Your password has been reset successfully!
              </p>

              <Link
                to="/login"
                className="mt-8 inline-block border border-white px-8 py-4 font-mono text-xs tracking-widest transition hover:bg-white hover:text-black"
              >
                BACK TO LOGIN
              </Link>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-10 space-y-5 text-left"
            >
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="New Password"
                autoComplete="new-password"
                required
                className="w-full border border-neutral-800 bg-transparent px-5 py-4 text-white placeholder-neutral-600 focus:border-white focus:outline-none"
              />

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm New Password"
                autoComplete="new-password"
                required
                className="w-full border border-neutral-800 bg-transparent px-5 py-4 text-white placeholder-neutral-600 focus:border-white focus:outline-none"
              />

              {error && (
                <p className="text-sm text-red-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full border border-white px-8 py-4 font-mono text-xs tracking-widest transition hover:bg-white hover:text-black disabled:opacity-50"
              >
                {loading ? "RESETTING..." : "RESET PASSWORD"}
              </button>
            </form>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}

export default ResetPassword;
