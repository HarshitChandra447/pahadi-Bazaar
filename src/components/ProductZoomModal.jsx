import { useEffect, useState } from "react";

export default function ProductZoomModal({ product, onClose, onAddToCart }) {
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    setZoom(1);
  }, [product]);

  if (!product) return null;

  const zoomIn = () => setZoom((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))));
  const zoomOut = () => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))));
  const resetZoom = () => setZoom(1);

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/70 p-4">
      <div className="w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
          <div>
            <h2 className="text-base font-semibold text-slate-900">{product.name}</h2>
            <p className="text-xs text-slate-500">{product.region}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2.5 py-1 text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            Close
          </button>
        </div>

        <div className="grid gap-6 p-5 md:grid-cols-2">
          <div className="flex flex-col">
            <div className="relative h-72 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <img
                src={product.image}
                alt={product.name}
                style={{ transform: `scale(${zoom})` }}
                className="h-full w-full object-cover transition-transform duration-200 ease-out"
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2">
              <span className="text-xs font-medium text-slate-600">
                Zoom: {Math.round(zoom * 100)}%
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={zoomOut}
                  disabled={zoom <= 0.75}
                  className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-100 disabled:opacity-40"
                >
                  Zoom Out (-)
                </button>
                <button
                  type="button"
                  onClick={resetZoom}
                  className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={zoomIn}
                  disabled={zoom >= 2.25}
                  className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-100 disabled:opacity-40"
                >
                  Zoom In (+)
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                {product.category}
              </span>
              <p className="mt-4 text-2xl font-bold text-slate-900">
                ₹{product.price.toLocaleString("en-IN")}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {product.description}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="mt-6 w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Add to Cart — ₹{product.price.toLocaleString("en-IN")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
