import Footer from "../components/footer";

function Checkout() {
  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      <div className="flex-1 px-6 pt-32 pb-40">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="font-mono text-xs tracking-[0.35em] text-neutral-500">
              CHECKOUT
            </p>

            <h1 className="mt-6 text-3xl font-light md:text-4xl">
              Complete your order.
            </h1>

            <p className="mx-auto mt-8 max-w-xl text-sm leading-7 text-neutral-400 md:text-base md:leading-8">
              Complete your details below and we'll prepare your order for pickup or delivery.
            </p>
          </div>

          <form className="mt-16 space-y-6">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border border-neutral-800 bg-transparent px-5 py-4 text-white placeholder-neutral-600 focus:border-white focus:outline-none"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border border-neutral-800 bg-transparent px-5 py-4 text-white placeholder-neutral-600 focus:border-white focus:outline-none"
            />

            <input
              type="text"
              placeholder="Street Address"
              className="w-full border border-neutral-800 bg-transparent px-5 py-4 text-white placeholder-neutral-600 focus:border-white focus:outline-none"
            />

            <div className="grid gap-6 md:grid-cols-2">
              <input
                type="text"
                placeholder="City"
                className="w-full border border-neutral-800 bg-transparent px-5 py-4 text-white placeholder-neutral-600 focus:border-white focus:outline-none"
              />

              <input
                type="text"
                placeholder="Postal Code"
                className="w-full border border-neutral-800 bg-transparent px-5 py-4 text-white placeholder-neutral-600 focus:border-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="mt-6 w-full border border-white px-8 py-4 font-mono text-sm tracking-[0.25em] transition-all duration-300 hover:bg-white hover:text-black"
            >
              PLACE ORDER
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </main>
  );
}

export default Checkout;