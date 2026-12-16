export default function ProductCard({
  product,
  quantityInCart = 0,
  onAddToCart,
  onUpdateQty,
  onInspectZoom,
  index = 0,
}) {
  const staggerDelay = Math.min(index * 75, 450);

  return (
    <article
      style={{ animationDelay: `${staggerDelay}ms` }}
      className="card-rise-in group relative flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white/95 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-700/35 hover:shadow-xl hover:shadow-stone-900/10"
    >
      <div className="relative aspect-4/3 w-full overflow-hidden bg-stone-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onClick={() => onInspectZoom(product)}
          className="h-full w-full cursor-zoom-in object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950/55 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90"
          aria-hidden="true"
        />

        {product.badge && (
          <span className="absolute top-3 left-3 rounded-full border border-white/25 bg-stone-950/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-amber-300 backdrop-blur-xs">
            {product.badge}
          </span>
        )}

        {quantityInCart > 0 && (
          <span className="absolute top-3 right-3 rounded-full bg-emerald-700 px-3 py-1 text-[11px] font-bold text-white shadow-sm">
            In Cart: {quantityInCart}
          </span>
        )}

        <button
          type="button"
          onClick={() => onInspectZoom(product)}
          className="absolute right-3 bottom-3 rounded-full border border-white/60 bg-white/90 px-3 py-1 text-xs font-semibold text-stone-900 shadow-xs backdrop-blur-xs transition duration-200 hover:bg-amber-300 hover:text-stone-950"
        >
          Zoom View
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] font-bold tracking-wider text-emerald-800 uppercase">
              {product.region}
            </p>
            <span className="inline-flex items-center rounded-full border border-emerald-700/20 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-emerald-800">
              Uttarakhand Local
            </span>
          </div>
          <h3 className="mt-1 font-display text-xl font-bold leading-snug text-stone-900 transition-colors group-hover:text-emerald-900">
            {product.name}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-stone-600 sm:text-sm">
            {product.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-stone-100 pt-3.5">
          <div>
            <span className="block text-[10px] font-semibold tracking-wider text-stone-400 uppercase">
              Price
            </span>
            <span className="text-lg font-bold text-slate-900">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
          </div>

          {quantityInCart > 0 ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={`Decrease quantity of ${product.name}`}
                onClick={() => onUpdateQty(product.id, quantityInCart - 1)}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-stone-300 bg-stone-50 text-sm font-bold text-stone-900 transition hover:bg-stone-200 active:scale-95"
              >
                -
              </button>
              <span className="min-w-7 text-center text-sm font-bold text-stone-900">
                {quantityInCart}
              </span>
              <button
                type="button"
                aria-label={`Increase quantity of ${product.name}`}
                onClick={() => onUpdateQty(product.id, quantityInCart + 1)}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-800 text-sm font-bold text-white shadow-xs transition hover:bg-emerald-900 active:scale-95"
              >
                +
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-800 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-all duration-200 hover:bg-emerald-900 active:scale-95"
            >
              <span>Add to Cart</span>
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">+</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
