function Card({ product, addToCart }) {
  return (
    <div className="group mx-auto flex min-h-[420px] w-full max-w-sm flex-col border border-neutral-800 p-4 text-center transition-all duration-500 hover:-translate-y-1 hover:border-white md:min-h-[620px] md:max-w-none md:p-6">
      <p className="mb-3 font-mono text-[10px] tracking-[0.35em] text-neutral-500 md:mb-4">
        SMALL BATCH
      </p>

      <img
        src={product.image}
        alt={product.name}
        className="mx-auto mb-5 h-36 w-full object-contain transition-transform duration-500 group-hover:scale-105 md:mb-8 md:h-64"
      />

      <h2 className="text-lg font-light transition-colors duration-300 group-hover:text-neutral-200 md:text-2xl">
        {product.name}
      </h2>

      <p className="mx-auto mt-2 min-h-[56px] max-w-xs text-sm leading-6 text-neutral-400 md:mt-4 md:min-h-[84px] md:leading-7">
        {product.description}
      </p>

      <p className="mt-4 font-mono text-sm tracking-wider md:mt-8 md:text-base">
        €{product.price.toFixed(2)}
      </p>

      <button
        onClick={() => addToCart(product)}
        className="mx-auto mt-auto border border-neutral-700 px-6 py-2.5 font-mono text-xs tracking-[0.25em] transition-all duration-300 hover:border-white hover:bg-white hover:text-black md:px-8 md:py-3"
      >
        ADD TO CART
      </button>
    </div>
  );
}

export default Card;
