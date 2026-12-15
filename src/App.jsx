import { useEffect, useMemo, useState } from "react";
import { CATEGORIES, PAHADI_PRODUCTS } from "./data/pahadiProducts";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import ProductZoomModal from "./components/ProductZoomModal";
import CartDrawer from "./components/CartDrawer";
import LoginModal from "./components/LoginModal";
import CheckoutModal from "./components/CheckoutModal";
import OrdersSection from "./components/OrdersSection";
import AdminSection from "./components/AdminSection";

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [category, setCategory] = useState("All");
  const [user, setUser] = useState(() => readStorage("pahadi_user_v4", null));
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [addresses, setAddresses] = useState(() => readStorage("pahadi_addresses_v4", []));
  const [selectedAddressId, setSelectedAddressId] = useState(() =>
    readStorage("pahadi_selected_address_v4", null)
  );
  const [cart, setCart] = useState(() => readStorage("pahadi_cart_v4", []));
  const [orders, setOrders] = useState(() => readStorage("pahadi_orders_v4", []));
  const [latestOrderBanner, setLatestOrderBanner] = useState(null);

  const [zoomProduct, setZoomProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [loginReason, setLoginReason] = useState("");
  const [pendingCheckout, setPendingCheckout] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("pahadi_user_v4", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("pahadi_addresses_v4", JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    localStorage.setItem("pahadi_selected_address_v4", JSON.stringify(selectedAddressId));
  }, [selectedAddressId]);

  useEffect(() => {
    localStorage.setItem("pahadi_cart_v4", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("pahadi_orders_v4", JSON.stringify(orders));
  }, [orders]);

  const filteredProducts = useMemo(() => {
    if (category === "All") return PAHADI_PRODUCTS;
    return PAHADI_PRODUCTS.filter((p) => p.category === category);
  }, [category]);

  const cartQtyById = useMemo(() => {
    const map = {};
    for (const item of cart) {
      map[item.id] = item.qty;
    }
    return map;
  }, [cart]);

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handleUpdateQty = (id, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty: nextQty } : i)));
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    if (!user) {
      setPendingCheckout(true);
      setLoginReason("Please log in or sign up to complete your purchase.");
      setIsLoginOpen(true);
      return;
    }
    setIsCheckoutOpen(true);
  };

  const handleAuthSuccess = (loggedInUser) => {
    setIsAdminLoggedIn(false);
    setUser(loggedInUser);
    if (loggedInUser?.address?.line1) {
      const signupAddr = {
        id: `signup-${loggedInUser.email}`,
        label: "Primary (Sign Up)",
        ...loggedInUser.address,
      };
      setAddresses((prev) => {
        const exists = prev.some((a) => a.id === signupAddr.id);
        return exists ? prev : [signupAddr, ...prev];
      });
      setSelectedAddressId((prev) => prev || signupAddr.id);
    }
    setIsLoginOpen(false);
    setLoginReason("");
    if (pendingCheckout) {
      setPendingCheckout(false);
      setIsCheckoutOpen(true);
    }
  };

  const handleAdminLogin = () => {
    setUser(null);
    setPendingCheckout(false);
    setIsCartOpen(false);
    setIsLoginOpen(false);
    setIsCheckoutOpen(false);
    setIsAdminLoggedIn(true);
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
  };

  const handleAddAddress = (newAddr) => {
    setAddresses((prev) => [...prev, newAddr]);
    setSelectedAddressId(newAddr.id);
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryCharge = subtotal > 0 && subtotal < 499 ? Math.round(subtotal * 0.1) : 0;
  const totalWithDelivery = subtotal + deliveryCharge;

  const handleConfirmOrder = ({ address: orderAddress, payment, total }) => {
    const now = new Date();
    const expectedDeliveryDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );

    const newOrder = {
      id: `PB-${Date.now().toString().slice(-6)}`,
      createdAtIso: now.toISOString(),
      createdAt: now.toLocaleString("en-IN"),
      expectedDeliveryDate,
      status: payment?.method === "upi" ? "Confirmed (UPI)" : "Confirmed (Cash on Delivery)",
      customerName: user?.name || orderAddress?.fullName || "Customer",
      customerEmail: user?.email || "",
      items: cart,
      address: orderAddress,
      payment,
      subtotal,
      deliveryCharge,
      total,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setLatestOrderBanner(newOrder);
    setCart([]);
    setIsCheckoutOpen(false);
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div id="top" className="himalayan-page-bg text-slate-900">
      <Navbar
        user={user}
        isAdminLoggedIn={isAdminLoggedIn}
        cartCount={totalCartItems}
        ordersCount={orders.length}
        onOpenLogin={() => {
          setPendingCheckout(false);
          setLoginReason("");
          setIsLoginOpen(true);
        }}
        onLogout={() => {
          setUser(null);
          setPendingCheckout(false);
        }}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <section className="steppe-intro-banner p-6 text-white sm:p-10">
          <div className="steppe-intro-photo" aria-hidden="true" />
          <div className="steppe-intro-scrim" aria-hidden="true" />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-200/30 bg-emerald-950/65 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-emerald-200 uppercase backdrop-blur-xs">
              <span>High Mountain Steppe · Kumaon &amp; Garhwal</span>
              <span className="text-emerald-400/70">•</span>
              <span>Colors of the Mountains</span>
            </div>

            <h1 className="mt-4 text-3xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl">
              Pahadi Bazaar — Bringing the Spirit &amp; Colors of the Mountains to Life
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-200 sm:text-base">
              Pahadi regions carry a rich tapestry of high mountain steppe, terraced ridges,
              handloom woolens, mountain grains, aromatic spices, and everyday crafts shaped by
              generations in Uttarakhand. Our goal is to bring the warmth, textures, and colors of
              these hills into a thoughtful digital space where every piece reflects the land it
              comes from.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#pahadi-products"
                className="rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-bold text-stone-950 shadow-sm transition hover:bg-amber-300 sm:text-sm"
              >
                Explore the Collection
              </a>
              <span className="text-xs text-stone-300">
                Kumaon &amp; Garhwal · Prices in INR (₹) · 7-Day Delivery Window
              </span>
            </div>
          </div>
        </section>

        {!isAdminLoggedIn && (
          <>
            <section id="pahadi-products" className="mt-10">
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200/90 bg-white/90 p-5 shadow-xs backdrop-blur-md sm:flex-row sm:items-center sm:p-6">
                <div>
                  <p className="text-xs font-bold tracking-widest text-emerald-800 uppercase">
                    Curated Mountain Collection
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-stone-900 sm:text-3xl">
                    Uttarakhand Products &amp; Artisan Goods
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                        category === cat
                          ? "bg-emerald-800 text-white shadow-sm"
                          : "bg-stone-100 text-stone-700 hover:bg-emerald-50 hover:text-emerald-900"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div
                key={category}
                className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filteredProducts.map((product, idx) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    quantityInCart={cartQtyById[product.id] || 0}
                    index={idx}
                    onAddToCart={handleAddToCart}
                    onUpdateQty={handleUpdateQty}
                    onInspectZoom={setZoomProduct}
                  />
                ))}
              </div>
            </section>

            <OrdersSection orders={orders} latestOrderBanner={latestOrderBanner} />
          </>
        )}

        <AdminSection
          orders={orders}
          isAdminLoggedIn={isAdminLoggedIn}
          onAdminLogin={handleAdminLogin}
          onAdminLogout={handleAdminLogout}
        />
      </main>

      <ProductZoomModal
        product={zoomProduct}
        onClose={() => setZoomProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        subtotal={subtotal}
        deliveryCharge={deliveryCharge}
        grandTotal={totalWithDelivery}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <LoginModal
        isOpen={isLoginOpen}
        reason={loginReason}
        onClose={() => {
          setIsLoginOpen(false);
          setPendingCheckout(false);
          setLoginReason("");
        }}
        user={user}
        onLogin={handleAuthSuccess}
        onLogout={() => setUser(null)}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        user={user}
        addresses={addresses}
        selectedAddressId={selectedAddressId}
        onSelectAddress={setSelectedAddressId}
        onAddAddress={handleAddAddress}
        items={cart}
        subtotal={subtotal}
        deliveryCharge={deliveryCharge}
        onOpenLogin={() => {
          setIsCheckoutOpen(false);
          setIsLoginOpen(true);
        }}
        onConfirmOrder={handleConfirmOrder}
      />
    </div>
  );
}
