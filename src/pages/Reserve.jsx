import Footer from "../components/footer";

function Reserve() {
  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      <div className="flex-1 px-6 pt-32 pb-40">
        <section className="mx-auto max-w-5xl text-center">
          <p className="font-mono text-xs tracking-[0.35em] text-neutral-500">
            RESERVE
          </p>

          <h1 className="mt-6 text-3xl font-light md:text-4xl">
            Visit Café Nook.
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-sm leading-7 text-neutral-400 md:text-base md:leading-8">
            For reservations, private events or questions, please contact us
            directly. Online reservations will be available soon.
          </p>
        </section>

        <section className="mx-auto mt-16 grid max-w-5xl gap-6 md:mt-24 md:grid-cols-3 md:gap-8">
          <div className="border border-neutral-800 p-6 text-center md:p-8">
            <p className="font-mono text-xs tracking-[0.3em] text-neutral-500">
              HOURS
            </p>

            <p className="mt-4 text-sm leading-7 text-neutral-300 md:mt-6 md:text-base md:leading-8">
              Mon–Fri: 08:00–18:00
              <br />
              Sat–Sun: 09:00–17:00
            </p>
          </div>

          <div className="border border-neutral-800 p-6 text-center md:p-8">
            <p className="font-mono text-xs tracking-[0.3em] text-neutral-500">
              CONTACT
            </p>

            <p className="mt-4 text-sm leading-7 text-neutral-300 md:mt-6 md:text-base md:leading-8">
              hello@cafenook.com
              <br />
              +49 30 12345678
            </p>
          </div>

          <div className="border border-neutral-800 p-6 text-center md:p-8">
            <p className="font-mono text-xs tracking-[0.3em] text-neutral-500">
              LOCATION
            </p>

            <p className="mt-4 text-sm leading-7 text-neutral-300 md:mt-6 md:text-base md:leading-8">
              Linienstraße 45
              <br />
              10119 Berlin
            </p>
          </div>
        </section>

        <div className="mx-auto mt-16 max-w-5xl border-t border-neutral-800 md:mt-24" />
      </div>

      <Footer />
    </main>
  );
}

export default Reserve;