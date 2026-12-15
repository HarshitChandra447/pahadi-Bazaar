export default function Navbar({
  user,
  hasAddress,
  cartCount,
  ordersCount,
  onOpenLogin,
  onOpenAddress,
  onOpenCart,
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5">
        <a href="#top" className="text-xl font-bold tracking-tight text-slate-900">
          Pahadi<span className="text-emerald-600">Bazaar</span>
        </a>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenLogin}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            {user ? `Hi, ${user.name.split(" ")[0]}` : "Login"}
          </button>

          <button
            type="button"
            onClick={onOpenAddress}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            {hasAddress ? "Address ✓" : "Add Address"}
          </button>

          <a
            href="#your-orders"
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            Orders ({ordersCount})
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
          >
            <span>Cart</span>
            <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-white">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
