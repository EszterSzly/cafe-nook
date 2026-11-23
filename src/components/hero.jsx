import { Link } from "react-router-dom";

function hero() {
  return (
    <section className="grid min-h-screen place-content-center px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.35em] text-neutral-400">
          Berlin · Small Batch Roastery
        </p>

        <h1 className="text-2xl font-light leading-tight tracking-tight lg:text-5xl">
          Freshly roasted coffee for
          <span className="block text-neutral-300 transition duration-300 hover:text-white">
            slow mornings.
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-base leading-7 text-neutral-400 lg:text-lg lg:leading-8">
          Specialty coffee, fresh pastries and roasted beans from Café Nook.
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-5">
          <Link
            to="/roastery"
            className="border border-neutral-700 px-8 py-4 font-mono text-sm tracking-[0.25em] transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
          >
            Roastery
          </Link>

          <Link
            to="/reserve"
            className="border border-neutral-700 bg-neutral-800 px-8 py-4 font-mono text-sm tracking-[0.25em] transition-all duration-300 hover:bg-neutral-600"
          >
            Reserve a Table
          </Link>
        </div>
      </div>
    </section>
  );
}

export default hero;