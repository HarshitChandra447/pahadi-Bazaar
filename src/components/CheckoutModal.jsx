import { useEffect, useState } from "react";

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
  onConfirmOrder,
}) {
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setError("");
      setPaymentMethod("upi");
      setUpiId("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const hasAddress = Boolean(address?.line1?.trim() && address?.city?.trim());

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    setError("");

    if (!user) {
      setError("Please log in or sign up first.");
      return;
    }

    if (!hasAddress) {
      setError("Please sign up with a delivery address first.");
      return;
    }

    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (paymentMethod === "upi" && !upiId.trim()) {
      setError("Please enter any UPI ID (for example: demo@upi) to proceed.");
      return;
    }

    onConfirmOrder({
      method: paymentMethod,
      label: paymentMethod === "upi" ? "Demo UPI" : "Cash on Delivery",
      upiId: paymentMethod === "upi" ? upiId.trim() : null,
    });
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(15, 23, 42, 0.68)",
        padding: "16px",
        overflowY: "auto",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "32rem",
          maxHeight: "90vh",
          overflowY: "auto",
          borderRadius: "1rem",
          backgroundColor: "#ffffff",
          border: "1px solid #e2e8f0",
          padding: "24px",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.35)",
          color: "#0f172a",
        }}
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 className="text-lg font-bold text-slate-900">Checkout &amp; Payment</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-2 py-1 text-sm text-slate-500 hover:bg-slate-100"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleSubmitOrder} className="mt-4 space-y-4 text-sm">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase text-slate-500">Account</span>
              <button
                type="button"
                onClick={onOpenLogin}
                className="text-xs font-semibold text-emerald-700 hover:underline"
              >
                {user ? "View Profile" : "Login / Sign Up"}
              </button>
            </div>
            <p className="mt-1 font-medium text-slate-900">
              {user ? `${user.name} (${user.email})` : "Not logged in yet"}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <span className="text-xs font-semibold uppercase text-slate-500">
              Delivery Address (Saved from Sign Up)
            </span>
            {hasAddress ? (
              <p className="mt-1 text-slate-700">
                {address.fullName} ({address.phone}) — {address.line1}, {address.city},{" "}
                {address.state} - {address.pincode}
              </p>
            ) : (
              <p className="mt-1 text-amber-700">
                No address found. Please sign up to save your delivery address.
              </p>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-3">
            <span className="block text-xs font-semibold uppercase text-slate-500">
              Demo Payment Method
            </span>

            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="radio"
                name="paymentMethod"
                value="upi"
                checked={paymentMethod === "upi"}
                onChange={() => {
                  setPaymentMethod("upi");
                  setError("");
                }}
              />
              <span className="font-medium text-slate-900">UPI (Demo / Fake UPI ID)</span>
            </label>

            {paymentMethod === "upi" && (
              <div className="pl-5">
                <label className="block text-xs font-medium text-slate-700">UPI ID</label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="e.g. demo@upi or testuser@okaxis"
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
                />
                <p className="mt-1 text-[11px] text-slate-500">
                  Demo mode: any UPI ID you type is accepted to simulate payment.
                </p>
              </div>
            )}

            <label className="flex items-center gap-2.5 cursor-pointer pt-1">
              <input
                type="radio"
                name="paymentMethod"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={() => {
                  setPaymentMethod("cod");
                  setError("");
                }}
              />
              <span className="font-medium text-slate-900">Cash on Delivery (COD)</span>
            </label>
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

          {error && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {error}
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={!user || !hasAddress || items.length === 0}
              className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {paymentMethod === "upi" ? "Pay with Demo UPI & Place Order" : "Place Cash on Delivery Order"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
