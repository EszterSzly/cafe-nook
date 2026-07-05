import Footer from "../components/footer";
import product from "../data/product";

function Shop({ cart, setCart }) {
  function addToCart(selectedProduct) {
    const existingProduct = cart.find(
      (item) => item.id === selectedProduct.id
    );

    if (existingProduct) {
      setCart(
        cart.map((item) =>
          item.id === selectedProduct.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...selectedProduct, quantity: 1 }]);
    }
  }

  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      <div className="flex-1 px-6 pt-32 pb-40">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-mono text-xs tracking-[0.35em] text-neutral-500">
            SHOP
          </p>

          <h1 className="mt-6 text-4xl font-light">
            Freshly roasted
            <br />
            for slow mornings.
          </h1>

          <p className="mx-auto mt-8 max-w-2xl leading-8 text-neutral-400">
            Discover our collection of specialty coffees, roasted in small
            batches and crafted with care.
          </p>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {product.map((singleProduct) => (
              <div
                key={singleProduct.id}
                className="group flex min-h-[620px] flex-col border border-neutral-800 p-6 text-center transition-all duration-500 hover:-translate-y-1 hover:border-white"
              >
                <p className="mb-4 font-mono text-[10px] tracking-[0.35em] text-neutral-500">
                  SMALL BATCH
                </p>

                <img
                  src={singleProduct.image}
                  alt={singleProduct.name}
                  className="mx-auto mb-8 h-64 w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />

                <h2 className="text-2xl font-light transition-colors duration-300 group-hover:text-neutral-200">
                  {singleProduct.name}
                </h2>

                <p className="mx-auto mt-4 min-h-[84px] max-w-xs text-sm leading-7 text-neutral-400">
                  {singleProduct.description}
                </p>

                <p className="mt-8 font-mono text-base tracking-wider">
                  €{singleProduct.price.toFixed(2)}
                </p>

                <button
                  onClick={() => addToCart(singleProduct)}
                  className="mx-auto mt-auto border border-neutral-700 px-8 py-3 font-mono text-xs tracking-[0.25em] transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
                >
                  ADD TO CART
                </button>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-24 max-w-5xl border-t border-neutral-800" />
        </div>
      </div>

      <Footer />
    </main>
  );
}

export default Shop;