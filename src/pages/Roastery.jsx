import { Link } from "react-router-dom";
import Footer from "../components/footer";

function Roastery() {
  return (
    <main className="bg-black text-white">
        {/* Hero */}
        <section className="relative h-[70vh] overflow-hidden">
        {/* Background Image */}
        <img
            src="/images/roastery.jpg"
            alt="Coffee Roastery"
            className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/45 to-black" />

        {/* Hero Content */}
        <div className="relative flex h-full items-center justify-center px-6 pt-24">
            <div className="mx-auto max-w-4xl text-center">
            <p className="font-mono text-xs tracking-[0.4em] text-neutral-300">
                THE ROASTERY
            </p>

            <h1 className="mt-6 text-3xl font-light leading-tight md:text-5xl">
                Small batch coffee,
                <br />
                roasted in Berlin.
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-base leading-7 text-neutral-300 md:text-lg md:leading-8">
                Carefully selected beans, roasted weekly and crafted for slow
                mornings.
            </p>

            <Link
                to="/shop"
                className="mt-10 inline-block border border-white px-8 py-4 font-mono text-sm tracking-[0.25em] transition-all duration-300 hover:bg-white hover:text-black"
            >
                SHOP BEANS
            </Link>
            </div>
        </div>
        </section>

      {/* About */}
      <section className="bg-black px-6 py-16 md:py-20">
        <div className="mx-auto max-w-5xl border-t border-neutral-800 pt-16 md:pt-20">
          <div className="grid gap-10 md:gap-16 md:grid-cols-2">
            <div>
              <p className="font-mono text-xs tracking-[0.35em] text-neutral-500">
                ABOUT
              </p>

              <h2 className="mt-6 text-3xl font-light leading-tight">
                Coffee roasted
                <br />
                with patience.
              </h2>
            </div>

            <div className="space-y-6 text-sm leading-7 text-neutral-400 md:space-y-8 md:text-base md:leading-8">
              <p>
                Every coffee is roasted in small batches to preserve clarity,
                sweetness and balance.
              </p>

              <p>
                We carefully source beans from trusted producers and roast them
                every week to ensure freshness in every cup.
              </p>

              <p>
                Whether espresso or filter, our goal is simple: coffee that
                feels calm, clean and memorable.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Roastery;
