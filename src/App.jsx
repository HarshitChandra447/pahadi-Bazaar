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

  // Active logged-in user (null when logged out or in admin mode)
  const [user, setUser] = useState(() => readStorage("pahadi_active_user_v1", null));
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() =>
    readStorage("pahadi_admin_session_v1", false)
  );

  // Keyed strictly by normalized email: { [email]: Address[] }
  const [addressesByEmail, setAddressesByEmail] = useState(() =>
    readStorage("pahadi_addresses_by_email_v1", {})
  );
  // Keyed strictly by normalized email: { [email]: selectedAddressId }
  const [selectedAddressByEmail, setSelectedAddressByEmail] = useState(() =>
    readStorage("pahadi_selected_addr_by_email_v1", {})
  );

  // All orders stored with customerEmail so each user sees only their own orders,
  // and only authenticated Admin sees all orders.
  const [allOrders, setAllOrders] = useState(() => readStorage("pahadi_all_orders_v1", []));
  const [latestOrderBanner, setLatestOrderBanner] = useState(null);

  const [cart, setCart] = useState(() => readStorage("pahadi_cart_v5", []));
  const [zoomProduct, setZoomProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authReason, setAuthReason] = useState("");
  const [pendingCheckout, setPendingCheckout] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("pahadi_active_user_v1", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("pahadi_admin_session_v1", JSON.stringify(isAdminLoggedIn));
  }, [isAdminLoggedIn]);

  useEffect(() => {
    localStorage.setItem("pahadi_addresses_by_email_v1", JSON.stringify(addressesByEmail));
  }, [addressesByEmail]);

  useEffect(() => {
    localStorage.setItem(
      "pahadi_selected_addr_by_email_v1",
      JSON.stringify(selectedAddressByEmail)
    );
  }, [selectedAddressByEmail]);

  useEffect(() => {
    localStorage.setItem("pahadi_all_orders_v1", JSON.stringify(allOrders));
  }, [allOrders]);

  useEffect(() => {
    localStorage.setItem("pahadi_cart_v5", JSON.stringify(cart));
  }, [cart]);

  const activeEmail = user?.email ? user.email.trim().toLowerCase() : null;

  const currentUserAddresses = useMemo(() => {
    if (!activeEmail) return [];
    const list = addressesByEmail[activeEmail];
    return Array.isArray(list) ? list : [];
  }, [activeEmail, addressesByEmail]);

  const currentSelectedAddressId = useMemo(() => {
    if (!activeEmail) return null;
    const savedId = selectedAddressByEmail[activeEmail];
    if (savedId && currentUserAddresses.some((a) => a.id === savedId)) {
      return savedId;
    }
    return currentUserAddresses[0]?.id || null;
  }, [activeEmail, selectedAddressByEmail, currentUserAddresses]);

  const currentUserOrders = useMemo(() => {
    if (!activeEmail) return [];
    return allOrders.filter(
      (o) => (o.customerEmail || "").trim().toLowerCase() === activeEmail
    );
  }, [activeEmail, allOrders]);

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
      setAuthReason("Please log in or sign up with your Gmail/email to complete your purchase.");
      setIsAuthModalOpen(true);
      return;
    }
    setIsCheckoutOpen(true);
  };

  const handleUserAuthSuccess = (loggedInUser) => {
    const emailKey = loggedInUser.email.trim().toLowerCase();
    setIsAdminLoggedIn(false);
    setUser({ ...loggedInUser, email: emailKey });

    const initialAddrs = Array.isArray(loggedInUser.addresses) ? loggedInUser.addresses : [];
    setAddressesByEmail((prev) => {
      if (Array.isArray(prev[emailKey]) && prev[emailKey].length > 0) {
        return prev;
      }
      return { ...prev, [emailKey]: initialAddrs };
    });

    setSelectedAddressByEmail((prev) => {
      if (prev[emailKey]) return prev;
      return { ...prev, [emailKey]: initialAddrs[0]?.id || null };
    });

    setIsAuthModalOpen(false);
    setAuthReason("");
    if (pendingCheckout) {
      setPendingCheckout(false);
      setIsCheckoutOpen(true);
    }
  };

  const handleUserLogout = () => {
    setUser(null);
    setPendingCheckout(false);
    setIsCheckoutOpen(false);
    setLatestOrderBanner(null);
  };

  const handleAdminLoginSuccess = () => {
    // Strictly log out standard user session when Admin logs in
    setUser(null);
    setPendingCheckout(false);
    setIsCartOpen(false);
    setIsCheckoutOpen(false);
    setIsAuthModalOpen(false);
    setLatestOrderBanner(null);
    setIsAdminLoggedIn(true);
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
  };

  const handleSelectAddress = (addrId) => {
    if (!activeEmail) return;
    setSelectedAddressByEmail((prev) => ({ ...prev, [activeEmail]: addrId }));
  };

  const handleAddAddress = (newAddr) => {
    if (!activeEmail) return;
    setAddressesByEmail((prev) => {
      const existing = Array.isArray(prev[activeEmail]) ? prev[activeEmail] : [];
      return { ...prev, [activeEmail]: [...existing, newAddr] };
    });
    setSelectedAddressByEmail((prev) => ({ ...prev, [activeEmail]: newAddr.id }));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryCharge = subtotal > 0 && subtotal < 499 ? Math.round(subtotal * 0.1) : 0;
  const totalWithDelivery = subtotal + deliveryCharge;

  const handleConfirmOrder = ({ address: orderAddress, payment, total }) => {
    if (!activeEmail) return;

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
      customerEmail: activeEmail,
      items: cart,
      address: orderAddress,
      payment,
      subtotal,
      deliveryCharge,
      total,
    };

    setAllOrders((prev) => [newOrder, ...prev]);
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
        userOrdersCount={currentUserOrders.length}
        onOpenAuth={() => {
          setPendingCheckout(false);
          setAuthReason("");
          setIsAuthModalOpen(true);
        }}
        onLogout={handleUserLogout}
        onAdminLogout={handleAdminLogout}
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

            {/* Your Orders appears ONLY when logged in as a standard user, showing only that user's Gmail orders */}
            <OrdersSection
              user={user}
              orders={currentUserOrders}
              latestOrderBanner={latestOrderBanner}
            />
          </>
        )}

        {/* Admin section appears ONLY when authenticated via Admin Login */}
        <AdminSection
          orders={allOrders}
          isAdminLoggedIn={isAdminLoggedIn}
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
        isOpen={isAuthModalOpen}
        reason={authReason}
        onClose={() => {
          setIsAuthModalOpen(false);
          setPendingCheckout(false);
          setAuthReason("");
        }}
        user={user}
        userAddresses={currentUserAddresses}
        isAdminLoggedIn={isAdminLoggedIn}
        onUserAuthSuccess={handleUserAuthSuccess}
        onUserLogout={handleUserLogout}
        onAdminLoginSuccess={handleAdminLoginSuccess}
        onAdminLogout={handleAdminLogout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        user={user}
        addresses={currentUserAddresses}
        selectedAddressId={currentSelectedAddressId}
        onSelectAddress={handleSelectAddress}
        onAddAddress={handleAddAddress}
        items={cart}
        subtotal={subtotal}
        deliveryCharge={deliveryCharge}
        onOpenLogin={() => {
          setIsCheckoutOpen(false);
          setIsAuthModalOpen(true);
        }}
        onConfirmOrder={handleConfirmOrder}
      />
    </div>
  );
}
