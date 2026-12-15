import { useEffect, useState } from "react";

const EMPTY_NEW_ADDRESS = {
  label: "Home",
  fullName: "",
  phone: "",
  line1: "",
  city: "",
  state: "Uttarakhand",
  pincode: "",
};

export default function CheckoutModal({
  isOpen,
  onClose,
  user,
  addresses = [],
  selectedAddressId,
  onSelectAddress,
  onAddAddress,
  items,
  subtotal,
  deliveryCharge,
  codCharge = 20,
  onOpenLogin,
  onConfirmOrder,
}) {
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAddr, setNewAddr] = useState(EMPTY_NEW_ADDRESS);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setError("");
      setPaymentMethod("upi");
      setUpiId("");
      setShowAddForm(addresses.length === 0);
      setNewAddr({
        label: addresses.length === 0 ? "Home" : `Address ${addresses.length + 1}`,
        fullName: user?.name || "",
        phone: user?.phone || "",
        line1: "",
        city: "",
        state: "Uttarakhand",
        pincode: "",
      });
    }
  }, [isOpen, addresses.length, user]);

  if (!isOpen) return null;

  const activeAddress =
    addresses.find((a) => a.id === selectedAddressId) || addresses[0] || null;
  const hasAddress = Boolean(activeAddress?.line1?.trim() && activeAddress?.city?.trim());
  const appliedCodFee = paymentMethod === "cod" ? codCharge : 0;
  const grandTotal = subtotal + deliveryCharge + appliedCodFee;

  const handleSaveNewAddress = () => {
    setError("");
    if (
      !newAddr.fullName.trim() ||
      !newAddr.phone.trim() ||
      !newAddr.line1.trim() ||
      !newAddr.city.trim() ||
      !newAddr.state.trim() ||
      !newAddr.pincode.trim()
    ) {
      setError("Please fill in all fields for the new delivery address.");
      return;
    }

    if (!/^\d{10}$/.test(newAddr.phone.trim())) {
      setError("Please enter a valid 10-digit mobile number for the delivery address.");
      return;
    }

    if (!/^\d{6}$/.test(newAddr.pincode.trim())) {
      setError("Please enter a valid 6-digit PIN code for the delivery address.");
      return;
    }

    const created = {
      id: `addr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      label: newAddr.label.trim() || "Saved Address",
      fullName: newAddr.fullName.trim(),
      phone: newAddr.phone.trim(),
      line1: newAddr.line1.trim(),
      city: newAddr.city.trim(),
      state: newAddr.state.trim(),
      pincode: newAddr.pincode.trim(),
    };

    onAddAddress(created);
    setShowAddForm(false);
    setNewAddr({
      label: `Address ${addresses.length + 2}`,
      fullName: user?.name || "",
      phone: user?.phone || "",
      line1: "",
      city: "",
      state: "Uttarakhand",
      pincode: "",
    });
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    setError("");

    if (!user) {
      setError("Please log in or sign up first.");
      return;
    }

    if (!hasAddress) {
      setError("Please select or add a delivery address before placing your order.");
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
      address: activeAddress,
      payment: {
        method: paymentMethod,
        label: paymentMethod === "upi" ? "Demo UPI" : "Cash on Delivery",
        upiId: paymentMethod === "upi" ? upiId.trim() : null,
        codFee: appliedCodFee,
      },
      codCharge: appliedCodFee,
      total: grandTotal,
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
          maxWidth: "34rem",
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

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase text-slate-500">
                Saved Addresses ({addresses.length})
              </span>
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setShowAddForm((prev) => !prev);
                }}
                className="text-xs font-semibold text-emerald-700 hover:underline"
              >
                {showAddForm ? "Cancel New Address" : "+ Add Address"}
              </button>
            </div>

            {addresses.length > 0 && (
              <div className="space-y-2">
                {addresses.map((addr) => {
                  const isSelected = activeAddress?.id === addr.id;
                  return (
                    <label
                      key={addr.id}
                      className={`flex items-start gap-2.5 rounded-xl border p-2.5 text-xs cursor-pointer transition ${
                        isSelected
                          ? "border-emerald-600 bg-emerald-50/70"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="checkoutAddress"
                        checked={isSelected}
                        onChange={() => onSelectAddress(addr.id)}
                        className="mt-0.5"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="font-bold text-slate-900">
                          {addr.label ? `${addr.label} · ` : ""}
                          {addr.fullName}
                        </span>{" "}
                        <span className="text-slate-500">({addr.phone})</span>
                        <p className="mt-0.5 text-slate-700">
                          {addr.line1}, {addr.city}, {addr.state} - {addr.pincode}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            )}

            {showAddForm && (
              <div className="space-y-2.5 rounded-xl border border-emerald-200 bg-white p-3">
                <p className="text-xs font-semibold text-emerald-900">Add Another Address</p>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-700">Tag</label>
                    <input
                      type="text"
                      value={newAddr.label}
                      onChange={(e) => setNewAddr((p) => ({ ...p, label: e.target.value }))}
                      placeholder="Home / Work"
                      className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-700">
                      Recipient Name
                    </label>
                    <input
                      type="text"
                      value={newAddr.fullName}
                      onChange={(e) => setNewAddr((p) => ({ ...p, fullName: e.target.value }))}
                      placeholder="Full name"
                      className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-700">Phone</label>
                    <input
                      type="tel"
                      maxLength={10}
                      value={newAddr.phone}
                      onChange={(e) =>
                        setNewAddr((p) => ({
                          ...p,
                          phone: e.target.value.replace(/\D/g, ""),
                        }))
                      }
                      placeholder="10-digit"
                      className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-700">
                    Street / Locality / Landmark
                  </label>
                  <input
                    type="text"
                    value={newAddr.line1}
                    onChange={(e) => setNewAddr((p) => ({ ...p, line1: e.target.value }))}
                    placeholder="House no., street, area"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-700">City</label>
                    <input
                      type="text"
                      value={newAddr.city}
                      onChange={(e) => setNewAddr((p) => ({ ...p, city: e.target.value }))}
                      placeholder="City / Town"
                      className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-700">State</label>
                    <input
                      type="text"
                      value={newAddr.state}
                      onChange={(e) => setNewAddr((p) => ({ ...p, state: e.target.value }))}
                      placeholder="Uttarakhand"
                      className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-700">PIN Code</label>
                    <input
                      type="text"
                      maxLength={6}
                      value={newAddr.pincode}
                      onChange={(e) =>
                        setNewAddr((p) => ({
                          ...p,
                          pincode: e.target.value.replace(/\D/g, ""),
                        }))
                      }
                      placeholder="6 digits"
                      className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleSaveNewAddress}
                    className="rounded-lg bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    Save &amp; Select Address
                  </button>
                </div>
              </div>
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
              <span className="font-medium text-slate-900">
                UPI (Demo / Fake UPI ID · ₹0 extra fee)
              </span>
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
              <span className="font-medium text-slate-900">
                Cash on Delivery (COD · +₹{codCharge} fee)
              </span>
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
            {appliedCodFee > 0 && (
              <div className="flex items-center justify-between text-slate-600">
                <span>Cash on Delivery Handling Fee</span>
                <span>₹{appliedCodFee.toLocaleString("en-IN")}</span>
              </div>
            )}
            <div className="flex items-center justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
              <span>Order Total</span>
              <span>₹{grandTotal.toLocaleString("en-IN")}</span>
            </div>
            <p className="text-[11px] text-slate-500">
              Estimated delivery: within 7 days of order placement.
            </p>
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
              {paymentMethod === "upi"
                ? "Pay with Demo UPI & Place Order"
                : `Place COD Order (+₹${codCharge})`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
