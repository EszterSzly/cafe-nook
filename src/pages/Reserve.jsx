import Footer from "../components/footer";

function Reserve() {
  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      <div className="flex-1 px-6 pt-32 pb-40">
        <section className="mx-auto max-w-5xl text-center">
          <p className="font-mono text-xs tracking-[0.35em] text-neutral-500">
            RESERVE
          </p>

          <h1 className="mt-6 text-4xl font-light">Visit Café Nook.</h1>

          <p className="mx-auto mt-8 max-w-2xl leading-8 text-neutral-400">
            For reservations, private events or questions, please contact us
            directly. Online reservations will be available soon.
          </p>
        </section>

        <section className="mx-auto mt-24 grid max-w-5xl gap-8 md:grid-cols-3">
          <div className="border border-neutral-800 p-8 text-center">
            <p className="font-mono text-xs tracking-[0.3em] text-neutral-500">
              HOURS
            </p>

            <p className="mt-6 leading-8 text-neutral-300">
              Mon–Fri: 08:00–18:00
              <br />
              Sat–Sun: 09:00–17:00
            </p>
          </div>

          <div className="border border-neutral-800 p-8 text-center">
            <p className="font-mono text-xs tracking-[0.3em] text-neutral-500">
              CONTACT
            </p>

            <p className="mt-6 leading-8 text-neutral-300">
              hello@cafenook.com
              <br />
              +49 30 12345678
            </p>
          </div>

          <div className="border border-neutral-800 p-8 text-center">
            <p className="font-mono text-xs tracking-[0.3em] text-neutral-500">
              LOCATION
            </p>

            <p className="mt-6 leading-8 text-neutral-300">
              Linienstraße 45
              <br />
              10119 Berlin
            </p>
          </div>
        </section>

        <div className="mx-auto mt-24 max-w-5xl border-t border-neutral-800" />
      </div>

      <Footer />
    </main>
  );
}

export default Reserve;