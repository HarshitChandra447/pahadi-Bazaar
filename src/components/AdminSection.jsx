export default function AdminSection({ orders, isAdminLoggedIn, onAdminLogout }) {
  if (!isAdminLoggedIn) return null;

  const totalRevenue = orders.reduce(
    (sum, o) => sum + (typeof o.total === "number" ? o.total : 0),
    0
  );

  return (
    <section
      id="admin-portal"
      className="mt-12 rounded-2xl border border-slate-300 bg-white/95 p-6 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
        <div>
          <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
            Store Operations · Admin Console
          </p>
          <h2 className="text-xl font-bold text-slate-900">All Customer Orders</h2>
        </div>

        <button
          type="button"
          onClick={onAdminLogout}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
        >
          Admin Logout
        </button>
      </div>

      <div className="mt-5 space-y-5">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase text-slate-500">Total Orders Placed</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{orders.length}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase text-slate-500">Delivery Window</p>
            <p className="mt-1 text-2xl font-bold text-emerald-800">Within 7 Days</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase text-slate-500">Total Order Value</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              ₹{totalRevenue.toLocaleString("en-IN")}
            </p>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500">
            No orders have been placed yet.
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
                      <span className="ml-2 text-xs font-medium text-slate-700">
                        · {order.customerName} ({order.customerEmail})
                      </span>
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
                        {order.payment?.label || "UPI"}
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
    </section>
  );
}
