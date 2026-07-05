import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

function Navbar({ cart }) {
  const cartQuantity = cart.reduce(
    (sum, product) => sum + product.quantity,
    0
  );

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 sm:py-5">
        <Link
          to="/"
          className="font-mono text-xs uppercase tracking-[0.2em] text-white sm:text-sm sm:tracking-[0.35em]"
        >
          Café Nook
        </Link>

        <div className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.15em] text-neutral-400 sm:gap-8 sm:text-xs sm:tracking-[0.25em]">
          <Link to="/roastery" className="transition hover:text-white">
            Roastery
          </Link>

          <Link to="/reserve" className="transition hover:text-white">
            Reserve
          </Link>

          <Link to="/cart" className="relative transition hover:text-white">
            <ShoppingBag size={18} strokeWidth={1.6} />

            {cartQuantity > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-white font-mono text-[10px] tracking-normal text-black">
                {cartQuantity}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;