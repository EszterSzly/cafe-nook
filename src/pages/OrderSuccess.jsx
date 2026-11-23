
import { Link, useLocation, Navigate } from "react-router-dom";
import { Check } from "lucide-react";
import Footer from "../components/footer";

function OrderSuccess() {
  const location = useLocation();
  const orderId = location.state?.orderId;

  if (!orderId) {
    return <Navigate to="/shop" replace />;
  }

  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      <div className="flex-1 px-6 pt-32 pb-40">
        <div className="mx-auto max-w-xl text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-neutral-700">
            <Check size={28} strokeWidth={1.5} />
          </div>

          <p className="mt-10 font-mono text-xs tracking-[0.35em] text-neutral-500">
            ORDER CONFIRMED
          </p>

          <h1 className="mt-6 text-3xl font-light lg:text-4xl">
            Thank you for your order.
          </h1>

          <p className="mt-6 text-sm leading-7 text-neutral-400">
            Your order has been placed successfully.
            Thank you for choosing Café Nook!
          </p>

          <div className="mt-12 border border-neutral-800 px-6 py-8">
            <p className="font-mono text-xs tracking-[0.25em] text-neutral-500">
              ORDER NUMBER
            </p>

            <p className="mt-4 text-2xl font-light">
              #{orderId}
            </p>
          </div>

          <Link
            to="/shop"
            className="mt-10 block border border-white px-8 py-4 font-mono text-sm tracking-[0.25em] transition-all duration-300 hover:bg-white hover:text-black"
          >
            BACK TO SHOP
          </Link>

          <Link
            to="/account"
            className="mt-6 block text-sm text-neutral-400 transition hover:text-white"
          >
            My Account
          </Link>

        </div>
      </div>

      <Footer />
    </main>
  );
}

export default OrderSuccess;
