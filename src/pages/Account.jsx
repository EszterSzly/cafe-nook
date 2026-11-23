
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserRound,
  Package,
  LogOut,
  Pencil,
  X,
  Check,
} from "lucide-react";
import Footer from "../components/footer";

function Account() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("profile");
  const [editing, setEditing] = useState(false);

  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [ordersError, setOrdersError] = useState("");

  const emptyProfile = {
    fullName: "",
    address: "",
    city: "",
    postalCode: "",
  };

  const [profile, setProfile] = useState(emptyProfile);
  const [savedProfile, setSavedProfile] = useState(emptyProfile);

  const [saveMessage, setSaveMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAccount = async () => {
      try {
        const response = await fetch(
          "http://localhost:8000/api/accounts/me/",
          { credentials: "include" }
        );

        if (response.status === 401) {
          navigate("/login", { replace: true });
          return;
        }

        if (!response.ok) {
          throw new Error("Could not load account.");
        }

        const userData = await response.json();
        setUser(userData);

        const profileResponse = await fetch(
          "http://localhost:8000/api/accounts/profile/",
          { credentials: "include" }
        );

        if (!profileResponse.ok) {
          throw new Error("Could not load profile.");
        }

        const data = await profileResponse.json();

        const loadedProfile = {
          fullName: data.fullName || "",
          address: data.address || "",
          city: data.city || "",
          postalCode: data.postalCode || "",
        };

        setProfile(loadedProfile);
        setSavedProfile(loadedProfile);

        const ordersResponse = await fetch(
          "http://localhost:8000/api/orders/my/",
          { credentials: "include" }
        );

        if (ordersResponse.ok) {
          const ordersData = await ordersResponse.json();
          setOrders(ordersData.orders || []);
        } else {
          setOrdersError("Could not load orders.");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAccount();
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSaveMessage("");
  };

  const handleCancel = () => {
    setProfile({ ...savedProfile });
    setEditing(false);
    setSaveMessage("");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveMessage("");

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
        "http://localhost:8000/api/accounts/profile/",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": csrfToken || "",
          },
          body: JSON.stringify(profile),
        }
      );

      if (!response.ok) {
        throw new Error("Could not save profile.");
      }

      setSavedProfile({ ...profile });
      setEditing(false);
      setSaveMessage("Your details have been saved.");
    } catch (err) {
      setSaveMessage(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    setError("");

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
        "http://localhost:8000/api/accounts/logout/",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "X-CSRFToken": csrfToken || "",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Logout failed.");
      }

      navigate("/login", { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  const fields = [
    { name: "fullName", label: "Full Name" },
    { name: "address", label: "Street Address" },
    { name: "city", label: "City" },
    { name: "postalCode", label: "Postal Code" },
  ];

  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      <div className="flex-1 px-6 pb-28 pt-32">
        <div className="mx-auto max-w-5xl">

          {/* Heading */}
          <div className="mb-12 border-b border-neutral-800 pb-8">
            <p className="font-mono text-xs tracking-[0.3em] text-neutral-500">
              CAFÉ NOOK / ACCOUNT
            </p>

            <h1 className="mt-4 text-3xl font-light">
              My Account
            </h1>

            <p className="mt-3 text-sm text-neutral-400">
              {user
                ? `Welcome back, ${user.username}.`
                : "Manage your account and orders."}
            </p>
          </div>

          {loading ? (
            <p className="text-sm text-neutral-400">
              Loading account...
            </p>
          ) : user ? (
            <div className="grid gap-10 md:grid-cols-[180px_minmax(0,1fr)]">

              {/* Sidebar */}
              <aside>
                <div className="flex gap-2 md:flex-col">
                  <button
                    type="button"
                    onClick={() => setActiveTab("profile")}
                    className={`flex flex-1 items-center gap-3 px-4 py-3 text-sm transition ${
                      activeTab === "profile"
                        ? "bg-white text-black"
                        : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
                    }`}
                  >
                    <UserRound size={17} />
                    Profile
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("orders")}
                    className={`flex flex-1 items-center gap-3 px-4 py-3 text-sm transition ${
                      activeTab === "orders"
                        ? "bg-white text-black"
                        : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
                    }`}
                  >
                    <Package size={17} />
                    Orders
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-5 flex items-center gap-3 px-4 py-3 text-sm text-neutral-500 transition hover:text-white md:mt-10"
                >
                  <LogOut size={17} />
                  Log Out
                </button>
              </aside>

              {/* Main content */}
              <section className="min-w-0">

                {activeTab === "profile" && (
                  <div className="border border-neutral-800 p-6 sm:p-8">

                    {/* Card heading */}
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <h2 className="text-xl font-light">
                          Personal Details
                        </h2>

                        <p className="mt-2 text-xs text-neutral-500">
                          Your account and delivery information
                        </p>
                      </div>

                      {!editing && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditing(true);
                            setSaveMessage("");
                          }}
                          className="flex items-center gap-2 border border-neutral-700 px-4 py-2 text-xs transition hover:border-white"
                        >
                          <Pencil size={14} />
                          EDIT DETAILS
                        </button>
                      )}
                    </div>

                    {/* Account info */}
                    <div className="mt-8 grid gap-6 border-t border-neutral-800 pt-7 sm:grid-cols-2">
                      <div>
                        <p className="font-mono text-xs tracking-wider text-neutral-500">
                          USERNAME
                        </p>
                        <p className="mt-2 break-words text-sm">
                          {user.username}
                        </p>
                      </div>

                      <div>
                        <p className="font-mono text-xs tracking-wider text-neutral-500">
                          EMAIL
                        </p>
                        <p className="mt-2 break-words text-sm">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    {/* Delivery address */}
                    <div className="mt-8 border-t border-neutral-800 pt-7">
                      <h3 className="mb-6 text-base font-light">
                        Delivery Address
                      </h3>

                      {editing ? (
                        <form onSubmit={handleSave}>
                          <div className="grid gap-5 sm:grid-cols-2">
                            {fields.map((field) => (
                              <div
                                key={field.name}
                                className={
                                  field.name === "fullName" ||
                                  field.name === "address"
                                    ? "sm:col-span-2"
                                    : ""
                                }
                              >
                                <label
                                  htmlFor={field.name}
                                  className="mb-2 block text-xs text-neutral-400"
                                >
                                  {field.label}
                                </label>

                                <input
                                  id={field.name}
                                  name={field.name}
                                  type="text"
                                  value={profile[field.name]}
                                  onChange={handleChange}
                                  placeholder={field.label}
                                  className="w-full border border-neutral-700 bg-transparent px-4 py-3 text-sm text-white outline-none focus:border-white"
                                />
                              </div>
                            ))}
                          </div>

                          <div className="mt-7 flex flex-wrap gap-3">
                            <button
                              type="submit"
                              disabled={saving}
                              className="flex items-center gap-2 bg-white px-5 py-3 text-xs text-black transition hover:bg-neutral-200 disabled:opacity-50"
                            >
                              <Check size={15} />
                              {saving ? "SAVING..." : "SAVE CHANGES"}
                            </button>

                            <button
                              type="button"
                              onClick={handleCancel}
                              className="flex items-center gap-2 border border-neutral-700 px-5 py-3 text-xs transition hover:border-white"
                            >
                              <X size={15} />
                              CANCEL
                            </button>
                          </div>
                        </form>
                      ) : (
                        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                          {fields.map((field) => (
                            <div key={field.name}>
                              <p className="font-mono text-xs tracking-wider text-neutral-500">
                                {field.label.toUpperCase()}
                              </p>

                              <p className="mt-2 break-words text-sm">
                                {profile[field.name] || "Not provided"}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {saveMessage && (
                        <p
                          role="status"
                          className="mt-5 text-sm text-neutral-400"
                        >
                          {saveMessage}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {activeTab === "orders" && (
                  <div>
                    <div className="mb-8">
                      <h2 className="text-xl font-light">
                        My Orders
                      </h2>
                      <p className="mt-2 text-sm text-neutral-500">
                        Your order history
                      </p>
                    </div>

                    {ordersError ? (
                      <p className="text-sm text-red-400">
                        {ordersError}
                      </p>
                    ) : orders.length === 0 ? (
                      <div className="border border-neutral-800 px-6 py-14 text-center">
                        <Package
                          size={30}
                          strokeWidth={1}
                          className="mx-auto text-neutral-500"
                        />

                        <p className="mt-5 text-sm text-neutral-400">
                          You haven't placed any orders yet.
                        </p>

                        <button
                          type="button"
                          onClick={() => navigate("/shop")}
                          className="mt-7 border border-white px-6 py-3 text-xs tracking-widest transition hover:bg-white hover:text-black"
                        >
                          EXPLORE SHOP
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-5">
                        {orders.map((order) => (
                          <div
                            key={order.id}
                            className="border border-neutral-800"
                          >
                            <div className="flex flex-wrap justify-between gap-3 border-b border-neutral-800 px-6 py-5">
                              <div>
                                <p className="font-mono text-sm">
                                  Order #{order.id}
                                </p>
                                <p className="mt-2 text-xs text-neutral-500">
                                  {new Date(
                                    order.createdAt
                                  ).toLocaleDateString("en-GB")}
                                </p>
                              </div>

                              <p className="text-sm">
                                €{Number(order.total).toFixed(2)}
                              </p>
                            </div>

                            <div className="space-y-3 px-6 py-5">
                              {order.items.map((item, index) => (
                                <div
                                  key={index}
                                  className="flex justify-between gap-4 text-sm"
                                >
                                  <span className="text-neutral-400">
                                    {item.name} × {item.quantity}
                                  </span>

                                  <span className="shrink-0">
                                    €
                                    {(
                                      Number(item.price) *
                                      item.quantity
                                    ).toFixed(2)}
                                  </span>
                                </div>
                              ))}
                            </div>

                            <div className="flex justify-between border-t border-neutral-800 px-6 py-4 text-sm">
                              <span className="text-neutral-400">
                                Total
                              </span>
                              <span>
                                €{Number(order.total).toFixed(2)}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </section>
            </div>
          ) : null}

          {error && (
            <p className="mt-8 text-sm text-red-400">
              {error}
            </p>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}

export default Account;




