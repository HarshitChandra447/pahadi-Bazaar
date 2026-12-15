export default function CheckoutModal({
  isOpen,
  onClose,
  user,
  address,
  items,
  subtotal,
  deliveryCharge,
  grandTotal,
  onOpenLogin,
  onOpenAddress,
  onConfirmOrder,
}) {
  if (!isOpen) return null;

  const hasAddress = Boolean(address?.line1?.trim() && address?.city?.trim());

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/60 p-4">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 className="text-lg font-bold text-slate-900">Checkout</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-2 py-1 text-sm text-slate-500 hover:bg-slate-100"
          >
            Close
          </button>
        </div>

        <div className="mt-4 space-y-4 text-sm">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase text-slate-500">Account</span>
              <button
                type="button"
                onClick={onOpenLogin}
                className="text-xs font-semibold text-emerald-700 hover:underline"
              >
                {user ? "Change" : "Login / Sign Up"}
              </button>
            </div>
            <p className="mt-1 font-medium text-slate-900">
              {user ? `${user.name} (${user.email})` : "Not logged in yet"}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase text-slate-500">
                Delivery Address
              </span>
              <button
                type="button"
                onClick={onOpenAddress}
                className="text-xs font-semibold text-emerald-700 hover:underline"
              >
                {hasAddress ? "Edit Address" : "Add Address"}
              </button>
            </div>
            {hasAddress ? (
              <p className="mt-1 text-slate-700">
                {address.fullName} ({address.phone}) — {address.line1}, {address.city},{" "}
                {address.state} - {address.pincode}
              </p>
            ) : (
              <p className="mt-1 text-amber-700">Please add a delivery address before placing order.</p>
            )}
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            <strong>Payment Gateway Not Attached:</strong> Clicking place order records this under{" "}
            <strong>Your Orders</strong> as a demo order without charging any card or UPI.
          </div>

          <div className="space-y-1.5 border-t border-slate-200 pt-3 text-sm">
            <div className="flex items-center justify-between text-slate-600">
              <span>Item Subtotal ({items.reduce((s, i) => s + i.qty, 0)} items)</span>
              <span>₹{subtotal.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span>Delivery Charge {subtotal < 499 ? "(10%)" : ""}</span>
              <span className={deliveryCharge === 0 ? "font-semibold text-emerald-700" : ""}>
                {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge.toLocaleString("en-IN")}`}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
              <span>Order Total</span>
              <span>₹{grandTotal.toLocaleString("en-IN")}</span>
            </div>
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Back
          </button>
          <button
            type="button"
            disabled={!user || !hasAddress || items.length === 0}
            onClick={onConfirmOrder}
            className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Place Order (No Payment)
          </button>
        </div>
      </div>
    </div>
  );
}
