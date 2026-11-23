import Footer from "../components/footer";
import { Link } from "react-router-dom";

function Cart({ cart, setCart }) {
  const total = cart.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  function increaseQuantity(productId) {
    setCart(
      cart.map((product) =>
        product.id === productId
          ? { ...product, quantity: product.quantity + 1 }
          : product
      )
    );
  }

  function decreaseQuantity(productId) {
    setCart(
      cart
        .map((product) =>
          product.id === productId
            ? { ...product, quantity: product.quantity - 1 }
            : product
        )
        .filter((product) => product.quantity > 0)
    );
  }

  function removeFromCart(productId) {
    setCart(cart.filter((product) => product.id !== productId));
  }

  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      <div className="flex-1 px-6 pt-32 pb-40">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-mono text-xs tracking-[0.35em] text-neutral-500">
            CART
          </p>

          <h1 className="mt-6 text-3xl font-light lg:text-4xl">
            Your Cart
          </h1>

          {cart.length === 0 ? (
            <div className="mt-10 mb-40">
              <p className="text-neutral-400">
                Your cart is empty.
              </p>

              <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-neutral-500 lg:text-base lg:leading-8">
                Looks like you haven't picked your coffee yet.
                Explore our small batch collection and find your next favorite roast.
              </p>

              <Link
                to="/shop"
                className="mt-12 inline-block border border-white px-8 py-4 font-mono text-sm tracking-[0.25em] transition-all duration-300 hover:bg-white hover:text-black"
              >
                SHOP BEANS
              </Link>
            </div>
          ) : (
            <div className="mt-16 mb-40 space-y-6">
              {cart.map((product) => (
                <div
                  key={product.id}
                  className="grid gap-6 border border-neutral-800 p-6 text-center md:grid-cols-[120px_1fr_auto] md:items-center md:text-left"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="mx-auto h-24 w-24 object-contain md:mx-0"
                  />

                  <div>
                    <h2 className="text-lg font-light lg:text-xl">
                      {product.name}
                    </h2>

                    <p className="mt-2 font-mono text-sm text-neutral-400">
                      €{product.price.toFixed(2)}
                    </p>

                    <button
                      onClick={() => removeFromCart(product.id)}
                      className="mt-4 font-mono text-xs tracking-[0.25em] text-neutral-500 transition hover:text-white"
                    >
                      REMOVE
                    </button>
                  </div>

                  <div className="flex flex-col items-center gap-4 md:items-end">
                    <div className="flex items-center border border-neutral-800">
                      <button
                        onClick={() => decreaseQuantity(product.id)}
                        className="px-4 py-2 text-neutral-400 transition hover:bg-white hover:text-black"
                      >
                        -
                      </button>

                      <span className="px-5 py-2 font-mono text-sm">
                        {product.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(product.id)}
                        className="px-4 py-2 text-neutral-400 transition hover:bg-white hover:text-black"
                      >
                        +
                      </button>
                    </div>

                    <p className="font-mono text-sm">
                      €{(product.price * product.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}

              <div className="mt-12 border-t border-neutral-800 pt-8 text-center md:text-right">
                <p className="font-mono text-base lg:text-lg">
                  Total: €{total.toFixed(2)}
                </p>

                <Link
                  to="/checkout"
                  className="mt-8 inline-block border border-white px-8 py-4 font-mono text-sm tracking-[0.25em] transition-all duration-300 hover:bg-white hover:text-black"
                >
                  CHECKOUT
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}

export default Cart;