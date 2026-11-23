function Card({ product, addToCart }) {
  return (
    <div className="group mx-auto flex min-h-[380px] w-full max-w-sm flex-col border border-neutral-800 p-4 text-center transition-all duration-500 hover:-translate-y-1 hover:border-white lg:min-h-[620px] lg:max-w-none lg:p-6">
      <p className="mb-3 font-mono text-[10px] tracking-[0.35em] text-neutral-500 lg:mb-4">
        SMALL BATCH
      </p>

      <img
        src={product.image}
        alt={product.name}
        className="mx-auto mb-4 h-28 w-full object-contain transition-transform duration-500 group-hover:scale-105 lg:mb-8 lg:h-64"
      />

      <h2 className="text-lg font-light transition-colors duration-300 group-hover:text-neutral-200 lg:text-2xl">
        {product.name}
      </h2>

      <p className="mx-auto mt-2 min-h-[50px] max-w-xs text-sm leading-6 text-neutral-400 lg:mt-4 lg:min-h-[84px] lg:leading-7">
        {product.description}
      </p>

      <p className="mt-4 font-mono text-sm tracking-wider lg:mt-8 lg:text-base">
        €{product.price.toFixed(2)}
      </p>

      <button
        onClick={() => addToCart(product)}
        className="mx-auto mt-auto border border-neutral-700 px-6 py-2.5 font-mono text-xs tracking-[0.25em] transition-all duration-300 hover:border-white hover:bg-white hover:text-black lg:px-8 lg:py-3"
      >
        ADD TO CART
      </button>
    </div>
  );
}

export default Card;
