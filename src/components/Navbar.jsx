export default function Navbar({
  user,
  isAdminLoggedIn,
  cartCount,
  ordersCount,
  onOpenLogin,
  onLogout,
  onOpenCart,
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5">
        <a href="#top" className="text-xl font-bold tracking-tight text-slate-900">
          Pahadi<span className="text-emerald-600">Bazaar</span>
        </a>

        <div className="flex flex-wrap items-center gap-2">
          {!isAdminLoggedIn && (
            <>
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

              {user ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onOpenLogin}
                    title="View profile and saved address"
                    className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                  >
                    Hi, {user.name.split(" ")[0]}
                  </button>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  Login / Sign Up
                </button>
              )}
            </>
          )}

          <a
            href="#admin-portal"
            className="rounded-lg border border-slate-300 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-200"
          >
            {isAdminLoggedIn ? "Admin Active" : "Admin"}
          </a>
        </div>
      </div>
    </header>
  );
}
