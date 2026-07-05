function Footer() {
  return (
    <footer className="border-t border-neutral-800 bg-black">
      <div className="mx-auto max-w-7xl px-6 py-12">

        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">

          <div className="text-center md:text-left">
            <h2 className="font-mono text-sm uppercase tracking-[0.35em] text-white">
              Café Nook
            </h2>

            <p className="mt-3 text-sm text-neutral-500">
              Berlin · Small Batch Roastery
            </p>
          </div>

          <nav className="flex gap-8 font-mono text-xs uppercase tracking-[0.25em] text-neutral-500">
            <a href="#" className="transition duration-300 hover:text-white">
              Instagram
            </a>

            <a href="#" className="transition duration-300 hover:text-white">
              Contact
            </a>

            <a href="#" className="transition duration-300 hover:text-white">
              Privacy
            </a>
          </nav>

        </div>

        <div className="mt-10 text-center md:text-left">
          <p className="font-mono text-[10px] tracking-[0.35em] text-neutral-600">
            © 2026 Café Nook
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;