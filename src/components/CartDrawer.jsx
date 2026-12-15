export default function CartDrawer({
  isOpen,
  onClose,
  items,
  subtotal,
  deliveryCharge,
  grandTotal,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}) {
  if (!isOpen) return null;

  const amountRemainingForFreeDelivery = Math.max(0, 499 - subtotal);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9998,
        display: "flex",
        justifyContent: "flex-end",
        backgroundColor: "rgba(2, 6, 23, 0.55)",
      }}
    >
      <aside
        style={{
          height: "100vh",
          width: "100%",
          maxWidth: "28rem",
          backgroundColor: "#ffffff",
          boxShadow: "-12px 0 36px rgba(15, 23, 42, 0.25)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="text-lg font-bold text-slate-900">Your Cart</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-2 py-1 text-sm font-medium text-slate-500 hover:bg-slate-100"
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <p className="py-12 text-center text-sm text-slate-500">
              Your cart is empty. Add Uttarakhand items to start checkout.
            </p>
          ) : (
            <>
              {amountRemainingForFreeDelivery > 0 ? (
                <div className="mb-3 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
                  Add <strong>₹{amountRemainingForFreeDelivery.toLocaleString("en-IN")}</strong> more
                  for <strong>FREE delivery</strong> (10% delivery charge applies below ₹499).
                </div>
              ) : (
                <div className="mb-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-900">
                  Your order qualifies for <strong>FREE delivery</strong>!
                </div>
              )}

              <ul className="divide-y divide-slate-200">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-4 py-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 shrink-0 rounded-lg bg-slate-100 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-semibold text-slate-900">{item.name}</h3>
                      <p className="mt-0.5 text-xs font-medium text-slate-600">
                        ₹{(item.price * item.qty).toLocaleString("en-IN")}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.qty - 1)}
                          className="h-7 w-7 rounded border border-slate-300 text-sm font-semibold hover:bg-slate-100"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-sm">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.qty + 1)}
                          className="h-7 w-7 rounded border border-slate-300 text-sm font-semibold hover:bg-slate-100"
                        >
                          +
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          className="ml-auto text-xs font-medium text-rose-600 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="space-y-2 border-t border-slate-200 bg-slate-50 px-5 py-4 text-sm">
            <div className="flex items-center justify-between text-slate-600">
              <span>Item Subtotal</span>
              <span>₹{subtotal.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span>Delivery Charge {subtotal < 499 ? "(10%)" : ""}</span>
              <span className={deliveryCharge === 0 ? "font-semibold text-emerald-700" : ""}>
                {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge.toLocaleString("en-IN")}`}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
              <span>Total</span>
              <span>₹{grandTotal.toLocaleString("en-IN")}</span>
            </div>
            <button
              type="button"
              onClick={onProceedToCheckout}
              className="mt-3 w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
