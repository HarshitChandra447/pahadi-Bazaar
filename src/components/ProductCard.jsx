export default function ProductCard({ product, onAddToCart, onInspectZoom }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition hover:shadow-md">
      <div className="group relative aspect-4/3 w-full overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onClick={() => onInspectZoom(product)}
          className="h-full w-full cursor-zoom-in object-cover transition duration-300 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 rounded-md bg-slate-900/85 px-2.5 py-1 text-xs font-medium text-white">
            {product.badge}
          </span>
        )}
        <button
          type="button"
          onClick={() => onInspectZoom(product)}
          className="absolute right-3 bottom-3 rounded-md bg-white/90 px-2.5 py-1 text-xs font-medium text-slate-800 shadow-xs backdrop-blur hover:bg-white"
        >
          Zoom View
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <p className="text-xs font-medium text-emerald-700">{product.region}</p>
          <h2 className="mt-1 text-base font-semibold text-slate-900">{product.name}</h2>
          <p className="mt-1 line-clamp-2 text-sm text-slate-600">{product.description}</p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
          <span className="text-lg font-bold text-slate-900">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="rounded-lg bg-emerald-600 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
