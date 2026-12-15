import { useEffect, useMemo, useState } from "react";
import { CATEGORIES, PAHADI_PRODUCTS } from "./data/pahadiProducts";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import ProductZoomModal from "./components/ProductZoomModal";
import CartDrawer from "./components/CartDrawer";
import LoginModal from "./components/LoginModal";
import AddressModal from "./components/AddressModal";
import CheckoutModal from "./components/CheckoutModal";
import OrdersSection from "./components/OrdersSection";

const DEFAULT_ADDRESS = {
  fullName: "Aarav Rawat",
  phone: "9876543210",
  line1: "Near Main Market Road",
  city: "Haldwani",
  state: "Uttarakhand",
  pincode: "263139",
};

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
  const [user, setUser] = useState(() => readStorage("pahadi_user_v1", null));
  const [address, setAddress] = useState(() => readStorage("pahadi_address_v1", DEFAULT_ADDRESS));
  const [cart, setCart] = useState(() => readStorage("pahadi_cart_v1", []));
  const [orders, setOrders] = useState(() => readStorage("pahadi_orders_v1", []));
  const [latestOrderBanner, setLatestOrderBanner] = useState(null);

  const [zoomProduct, setZoomProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isAddressOpen, setIsAddressOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("pahadi_user_v1", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("pahadi_address_v1", JSON.stringify(address));
  }, [address]);

  useEffect(() => {
    localStorage.setItem("pahadi_cart_v1", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("pahadi_orders_v1", JSON.stringify(orders));
  }, [orders]);

  const filteredProducts = useMemo(() => {
    if (category === "All") return PAHADI_PRODUCTS;
    return PAHADI_PRODUCTS.filter((p) => p.category === category);
  }, [category]);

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
      setIsLoginOpen(true);
      return;
    }
    setIsCheckoutOpen(true);
  };

  const handleConfirmOrder = () => {
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const newOrder = {
      id: `PB-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toLocaleString("en-IN"),
      status: "Confirmed (Payment Pending / Demo Checkout)",
      items: cart,
      address,
      total,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setLatestOrderBanner(newOrder);
    setCart([]);
    setIsCheckoutOpen(false);
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const hasAddress = Boolean(address?.line1?.trim() && address?.city?.trim());

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        user={user}
        hasAddress={hasAddress}
        cartCount={totalCartItems}
        ordersCount={orders.length}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenAddress={() => setIsAddressOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Uttarakhand Local Storefront · Prices in INR (₹)
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Pahadi Bazaar — Authentic Goods Across Uttarakhand
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Browse woolens, hill grains, spices, and crafts from Kumaon and Garhwal. Click any
            product image to zoom in or out, add items to cart, log in, set your address, and place
            a checkout order under Your Orders.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  category === cat
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onInspectZoom={setZoomProduct}
            />
          ))}
        </section>

        <OrdersSection orders={orders} latestOrderBanner={latestOrderBanner} />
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
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        user={user}
        onLogin={setUser}
        onLogout={() => setUser(null)}
      />

      <AddressModal
        isOpen={isAddressOpen}
        onClose={() => setIsAddressOpen(false)}
        address={address}
        onSaveAddress={setAddress}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        user={user}
        address={address}
        items={cart}
        onOpenLogin={() => {
          setIsCheckoutOpen(false);
          setIsLoginOpen(true);
        }}
        onOpenAddress={() => {
          setIsCheckoutOpen(false);
          setIsAddressOpen(true);
        }}
        onConfirmOrder={handleConfirmOrder}
      />
    </div>
  );
}
