export default function Navbar({
  user,
  isAdminLoggedIn,
  cartCount,
  userOrdersCount,
  onOpenAuth,
  onLogout,
  onAdminLogout,
  onOpenCart,
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5">
        <a href="#top" className="text-xl font-bold tracking-tight text-slate-900">
          Pahadi<span className="text-emerald-600">Bazaar</span>
        </a>

        <div className="flex flex-wrap items-center gap-2">
          {isAdminLoggedIn ? (
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white">
                Admin Mode
              </span>
              <button
                type="button"
                onClick={onAdminLogout}
                className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
              >
                Admin Logout
              </button>
            </div>
          ) : (
            <>
              {user && (
                <a
                  href="#your-orders"
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Orders ({userOrdersCount})
                </a>
              )}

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
                    onClick={onOpenAuth}
                    title="View profile and saved addresses"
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
                  onClick={onOpenAuth}
                  className="rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  Login / Sign Up
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
}
