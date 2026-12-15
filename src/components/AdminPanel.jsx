import { useState } from "react";

export default function AdminPanel({ isOpen, onClose, orders }) {
  const [adminId, setAdminId] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleAdminLogin = (e) => {
    e.preventDefault();
    setError("");

    const cleanId = adminId.trim().toLowerCase();
    const cleanPass = adminPassword.trim();

    if (
      (cleanId === "admin@pahadibazaar.in" || cleanId === "admin") &&
      cleanPass === "pahadi2026"
    ) {
      setIsAuthenticated(true);
      setAdminPassword("");
      return;
    }

    setError("Invalid Admin ID or Password. Use admin@pahadibazaar.in and pahadi2026.");
  };

  const totalRevenue = orders.reduce(
    (sum, o) => sum + (typeof o.total === "number" ? o.total : 0),
    0
  );

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(2, 6, 23, 0.72)",
        padding: "16px",
        overflowY: "auto",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: isAuthenticated ? "56rem" : "28rem",
          maxHeight: "90vh",
          overflowY: "auto",
          borderRadius: "1rem",
          backgroundColor: "#ffffff",
          border: "1px solid #cbd5e1",
          padding: "24px",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.4)",
          color: "#0f172a",
        }}
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-3.5">
          <div>
            <p className="text-[11px] font-bold tracking-wider text-emerald-800 uppercase">
              Pahadi Bazaar Operations
            </p>
            <h2 className="text-xl font-bold text-slate-900">
              {isAuthenticated ? "Admin Order Console" : "Admin Portal Sign In"}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <button
                type="button"
                onClick={() => {
                  setIsAuthenticated(false);
                  setAdminId("");
                  setAdminPassword("");
                }}
                className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                Lock Admin
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-md px-2.5 py-1 text-sm font-medium text-slate-500 hover:bg-slate-100"
            >
              Close
            </button>
          </div>
        </div>

        {!isAuthenticated ? (
          <form onSubmit={handleAdminLogin} className="mt-4 space-y-4 text-sm">
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
              <strong>Admin ID:</strong> <code className="font-semibold">admin@pahadibazaar.in</code>{" "}
              (or <code className="font-semibold">admin</code>) · <strong>Passkey:</strong>{" "}
              <code className="font-semibold">pahadi2026</code>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">Admin ID</label>
              <input
                type="text"
                required
                value={adminId}
                onChange={(e) => setAdminId(e.target.value)}
                placeholder="admin@pahadibazaar.in"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">Admin Passkey</label>
              <input
                type="password"
                required
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Enter admin passkey"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            {error && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Access Admin Orders
            </button>
          </form>
        ) : (
          <div className="mt-5 space-y-5">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase text-slate-500">Total Orders Placed</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">{orders.length}</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase text-slate-500">Delivery Window</p>
                <p className="mt-1 text-2xl font-bold text-emerald-800">Up to 7 Days</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase text-slate-500">Gross Order Value</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">
                  ₹{totalRevenue.toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            {orders.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500">
                No customer orders have been placed yet.
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map((order) => {
                  const placedDate =
                    order.createdAt ||
                    (order.createdAtIso
                      ? new Date(order.createdAtIso).toLocaleString("en-IN")
                      : "Today");
                  const expectedDelivery =
                    order.expectedDeliveryDate ||
                    new Date(
                      (order.createdAtIso ? new Date(order.createdAtIso).getTime() : Date.now()) +
                        7 * 24 * 60 * 60 * 1000
                    ).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    });

                  return (
                    <div
                      key={order.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
                        <div>
                          <span className="font-bold text-slate-900">Order #{order.id}</span>
                          {order.customerName && (
                            <span className="ml-2 text-xs font-medium text-slate-700">
                              · {order.customerName}
                              {order.customerEmail ? ` (${order.customerEmail})` : ""}
                            </span>
                          )}
                        </div>
                        <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                          {order.status}
                        </span>
                      </div>

                      <div className="mt-2.5 grid gap-2 text-xs text-slate-700 sm:grid-cols-3">
                        <div>
                          <span className="font-semibold text-slate-500">Placed Date:</span>{" "}
                          <span>{placedDate}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-slate-500">
                            Expected Delivery (7 Days):
                          </span>{" "}
                          <strong className="text-emerald-800">{expectedDelivery}</strong>
                        </div>
                        <div>
                          <span className="font-semibold text-slate-500">Payment:</span>{" "}
                          <span>
                            {order.payment?.label || "Demo"}
                            {order.payment?.upiId ? ` (${order.payment.upiId})` : ""}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2.5 text-xs text-slate-600">
                        <span>
                          Address: <strong>{order.address?.fullName}</strong> —{" "}
                          {order.address?.line1}, {order.address?.city}, {order.address?.state} (
                          {order.address?.pincode})
                        </span>
                        <span className="text-sm font-bold text-slate-900">
                          Total: ₹{(order.total || 0).toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
