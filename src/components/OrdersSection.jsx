export default function OrdersSection({ orders, latestOrderBanner }) {
  return (
    <section id="your-orders" className="mt-12 rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Your Orders</h2>
          <p className="text-xs text-slate-500">
            Free delivery on ₹499+ (10% below ₹499) · +₹20 fee for Cash on Delivery · Expected
            delivery within 7 days.
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
          {orders.length} {orders.length === 1 ? "Order" : "Orders"}
        </span>
      </div>

      {latestOrderBanner && (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950">
          <p className="font-bold">This is your order — Order #{latestOrderBanner.id}</p>
          <p className="mt-0.5 text-xs text-emerald-800">
            Status: {latestOrderBanner.status} · Total: ₹
            {latestOrderBanner.total.toLocaleString("en-IN")}
            {latestOrderBanner.expectedDeliveryDate
              ? ` · Expected by ${latestOrderBanner.expectedDeliveryDate} (7-day window)`
              : ""}
          </p>
        </div>
      )}

      {orders.length === 0 ? (
        <p className="mt-6 text-sm text-slate-500">
          No orders yet. Add products to cart, sign up with your profile &amp; address, and checkout.
        </p>
      ) : (
        <div className="mt-5 space-y-4">
          {orders.map((order) => {
            const subtotal =
              typeof order.subtotal === "number"
                ? order.subtotal
                : order.items.reduce((sum, item) => sum + item.price * item.qty, 0);
            const deliveryCharge =
              typeof order.deliveryCharge === "number"
                ? order.deliveryCharge
                : subtotal > 0 && subtotal < 499
                  ? Math.round(subtotal * 0.1)
                  : 0;
            const codFee =
              typeof order.codCharge === "number"
                ? order.codCharge
                : order.payment?.method === "cod"
                  ? 20
                  : 0;
            const total =
              typeof order.total === "number"
                ? order.total
                : subtotal + deliveryCharge + codFee;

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
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
                  <div>
                    <span className="font-bold text-slate-900">Order #{order.id}</span>
                    <span className="ml-2 text-xs text-slate-500">{order.createdAt}</span>
                  </div>
                  <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                    {order.status}
                  </span>
                </div>

                <ul className="mt-3 space-y-1 text-slate-700">
                  {order.items.map((item) => (
                    <li key={item.id} className="flex justify-between text-xs sm:text-sm">
                      <span>
                        {item.name} × {item.qty}
                      </span>
                      <span className="font-medium">
                        ₹{(item.price * item.qty).toLocaleString("en-IN")}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 space-y-1 border-t border-slate-200 pt-2.5 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Item Subtotal</span>
                    <span>₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Charge {subtotal < 499 ? "(10%)" : ""}</span>
                    <span className={deliveryCharge === 0 ? "font-semibold text-emerald-700" : ""}>
                      {deliveryCharge === 0
                        ? "FREE"
                        : `₹${deliveryCharge.toLocaleString("en-IN")}`}
                    </span>
                  </div>
                  {codFee > 0 && (
                    <div className="flex justify-between">
                      <span>Cash on Delivery Fee</span>
                      <span>₹{codFee.toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  {order.payment?.label && (
                    <div className="flex justify-between">
                      <span>Payment</span>
                      <span>
                        {order.payment.label}
                        {order.payment.upiId ? ` (${order.payment.upiId})` : ""}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Expected Delivery (7-Day Range)</span>
                    <strong className="text-emerald-800">{expectedDelivery}</strong>
                  </div>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2.5 text-xs text-slate-600">
                  <span>
                    Deliver to: <strong>{order.address.fullName}</strong>, {order.address.city},{" "}
                    {order.address.state} ({order.address.pincode})
                  </span>
                  <span className="text-sm font-bold text-slate-900">
                    Total: ₹{total.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
