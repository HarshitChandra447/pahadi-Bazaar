import { useEffect, useState } from "react";

const USERS_STORAGE_KEY = "pahadi_registered_users_v2";
const ADMIN_CREDENTIALS = [
  { id: "admin@pahadibazaar.in", passkey: "pahadi2026" },
  { id: "admin", passkey: "pahadi2026" },
];

function readRegisteredUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveRegisteredUsers(users) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

export default function LoginModal({
  isOpen,
  reason,
  onClose,
  user,
  userAddresses = [],
  isAdminLoggedIn,
  onUserAuthSuccess,
  onUserLogout,
  onAdminLoginSuccess,
  onAdminLogout,
}) {
  // 'user-login' | 'user-signup' | 'admin-login'
  const [authView, setAuthView] = useState("user-login");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("Uttarakhand");
  const [pincode, setPincode] = useState("");

  const [adminId, setAdminId] = useState("");
  const [adminPasskey, setAdminPasskey] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setError("");
      setPassword("");
      setConfirmPassword("");
      setAdminPasskey("");
      setAuthView("user-login");
      if (!user) {
        setName("");
        setAge("");
        setPhone("");
        setEmail("");
        setAddressLine1("");
        setCity("");
        setStateName("Uttarakhand");
        setPincode("");
      }
    }
  }, [isOpen, user]);

  if (!isOpen) return null;

  const switchView = (nextView) => {
    setAuthView(nextView);
    setError("");
    setPassword("");
    setConfirmPassword("");
    setAdminPasskey("");
  };

  const handleUserSubmit = (e) => {
    e.preventDefault();
    setError("");

    const normalizedEmail = email.trim().toLowerCase();
    const registeredUsers = readRegisteredUsers();

    if (authView === "user-signup") {
      if (
        !name.trim() ||
        !age.trim() ||
        !phone.trim() ||
        !normalizedEmail ||
        !password ||
        !addressLine1.trim() ||
        !city.trim() ||
        !stateName.trim() ||
        !pincode.trim()
      ) {
        setError(
          "Please fill in your name, age, phone number, delivery address, email, and password."
        );
        return;
      }

      const parsedAge = Number(age);
      if (!Number.isInteger(parsedAge) || parsedAge < 13 || parsedAge > 120) {
        setError("Please enter a valid age between 13 and 120.");
        return;
      }

      if (!/^\d{10}$/.test(phone.trim())) {
        setError("Please enter a valid 10-digit mobile number.");
        return;
      }

      if (!/^\d{6}$/.test(pincode.trim())) {
        setError("Please enter a valid 6-digit PIN code.");
        return;
      }

      if (password.length < 4) {
        setError("Password must be at least 4 characters long.");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match. Please re-enter the same password.");
        return;
      }

      const existing = registeredUsers.find(
        (u) => u.email.toLowerCase() === normalizedEmail
      );
      if (existing) {
        setError("An account with this Gmail/email already exists. Please log in instead.");
        return;
      }

      const primaryAddress = {
        id: `addr-${normalizedEmail}-primary`,
        label: "Primary",
        fullName: name.trim(),
        phone: phone.trim(),
        line1: addressLine1.trim(),
        city: city.trim(),
        state: stateName.trim(),
        pincode: pincode.trim(),
      };

      const newProfile = {
        name: name.trim(),
        age: parsedAge,
        phone: phone.trim(),
        email: normalizedEmail,
        password,
        addresses: [primaryAddress],
      };

      saveRegisteredUsers([...registeredUsers, newProfile]);

      const { password: _hidden, ...sessionUser } = newProfile;
      onUserAuthSuccess(sessionUser);
      return;
    }

    // user-login
    if (!normalizedEmail || !password) {
      setError("Please enter your registered email and password.");
      return;
    }

    const matchedUser = registeredUsers.find(
      (u) => u.email.toLowerCase() === normalizedEmail
    );

    if (!matchedUser) {
      setError("No account found with this email. Choose User Sign Up to create your profile.");
      return;
    }

    if (matchedUser.password !== password) {
      setError("Incorrect password. Please try again.");
      return;
    }

    const { password: _hidden, ...sessionUser } = matchedUser;
    onUserAuthSuccess(sessionUser);
  };

  const handleAdminSubmit = (e) => {
    e.preventDefault();
    setError("");

    const cleanId = adminId.trim().toLowerCase();
    const cleanPass = adminPasskey.trim();
    const valid = ADMIN_CREDENTIALS.some(
      (cred) => cred.id.toLowerCase() === cleanId && cred.passkey === cleanPass
    );

    if (!valid) {
      setError("Invalid Admin ID or Passkey. Use admin@pahadibazaar.in and pahadi2026.");
      return;
    }

    onAdminLoginSuccess();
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
        backgroundColor: "rgba(15, 23, 42, 0.72)",
        padding: "16px",
        overflowY: "auto",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "31rem",
          maxHeight: "90vh",
          overflowY: "auto",
          borderRadius: "1rem",
          backgroundColor: "#ffffff",
          border: "1px solid #e2e8f0",
          padding: "24px",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.4)",
          color: "#0f172a",
        }}
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="text-lg font-bold text-slate-900">
            {isAdminLoggedIn
              ? "Admin Session Active"
              : user
                ? "Your Profile"
                : authView === "user-signup"
                  ? "User Sign Up"
                  : authView === "admin-login"
                    ? "Admin Access"
                    : "User Login"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-2 py-1 text-sm font-medium text-slate-500 hover:bg-slate-100"
          >
            Close
          </button>
        </div>

        {isAdminLoggedIn ? (
          <div className="mt-4 space-y-4 text-sm">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
              <p className="font-semibold">You are signed in as Admin.</p>
              <p className="mt-1 text-xs text-emerald-800">
                Standard user accounts are logged out while Admin mode is active.
              </p>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onAdminLogout();
                  onClose();
                }}
                className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
              >
                Admin Logout
              </button>
            </div>
          </div>
        ) : user ? (
          <div className="mt-4 space-y-4 text-sm">
            <div className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p>
                <span className="text-xs font-semibold uppercase text-slate-500">Name:</span>{" "}
                <span className="font-semibold text-slate-900">{user.name}</span>
              </p>
              <p>
                <span className="text-xs font-semibold uppercase text-slate-500">Age:</span>{" "}
                <span className="text-slate-800">{user.age}</span>
              </p>
              <p>
                <span className="text-xs font-semibold uppercase text-slate-500">Phone:</span>{" "}
                <span className="text-slate-800">{user.phone}</span>
              </p>
              <p>
                <span className="text-xs font-semibold uppercase text-slate-500">
                  Email (Account Key):
                </span>{" "}
                <span className="text-slate-800">{user.email}</span>
              </p>
              <div className="border-t border-slate-200 pt-2">
                <p className="text-xs font-semibold uppercase text-slate-500">
                  Saved Addresses for {user.email} ({userAddresses.length})
                </p>
                {userAddresses.length === 0 ? (
                  <p className="mt-1 text-xs text-slate-500">No addresses saved yet.</p>
                ) : (
                  <ul className="mt-1.5 space-y-1.5">
                    {userAddresses.map((addr) => (
                      <li
                        key={addr.id}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700"
                      >
                        <strong>{addr.label || "Address"}:</strong> {addr.fullName} ({addr.phone}) —{" "}
                        {addr.line1}, {addr.city}, {addr.state} - {addr.pincode}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onUserLogout();
                  onClose();
                }}
                className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
              >
                Logout
              </button>
            </div>
          </div>
        ) : (
          <>
            {reason && (
              <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900">
                {reason}
              </div>
            )}

            {/* Mode selector: User Login / User Sign Up / Admin Sign In */}
            <div className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => switchView("user-login")}
                className={`rounded-lg py-1.5 text-xs font-semibold transition ${
                  authView === "user-login"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                User Login
              </button>
              <button
                type="button"
                onClick={() => switchView("user-signup")}
                className={`rounded-lg py-1.5 text-xs font-semibold transition ${
                  authView === "user-signup"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                User Sign Up
              </button>
              <button
                type="button"
                onClick={() => switchView("admin-login")}
                className={`rounded-lg py-1.5 text-xs font-semibold transition ${
                  authView === "admin-login"
                    ? "bg-slate-900 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Admin Login
              </button>
            </div>

            {authView === "admin-login" ? (
              <form onSubmit={handleAdminSubmit} className="mt-4 space-y-3.5">
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
                  <strong>Admin ID:</strong>{" "}
                  <code className="font-semibold">admin@pahadibazaar.in</code> (or{" "}
                  <code className="font-semibold">admin</code>) · <strong>Passkey:</strong>{" "}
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
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">Admin Passkey</label>
                  <input
                    type="password"
                    required
                    value={adminPasskey}
                    onChange={(e) => setAdminPasskey(e.target.value)}
                    placeholder="Enter admin passkey"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  Sign In as Admin
                </button>
              </form>
            ) : (
              <form onSubmit={handleUserSubmit} className="mt-4 space-y-3.5">
                {authView === "user-signup" && (
                  <>
                    <div>
                      <label className="block text-xs font-medium text-slate-700">Full Name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-slate-700">Age</label>
                        <input
                          type="number"
                          min="13"
                          max="120"
                          required
                          value={age}
                          onChange={(e) => setAge(e.target.value)}
                          placeholder="e.g. 22"
                          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-700">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          required
                          maxLength={10}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                          placeholder="10-digit number"
                          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700">
                        Street / Locality / Landmark
                      </label>
                      <input
                        type="text"
                        required
                        value={addressLine1}
                        onChange={(e) => setAddressLine1(e.target.value)}
                        placeholder="House no., street, locality"
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      <div>
                        <label className="block text-xs font-medium text-slate-700">
                          City / Town
                        </label>
                        <input
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="e.g. Haldwani"
                          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-700">State</label>
                        <input
                          type="text"
                          required
                          value={stateName}
                          onChange={(e) => setStateName(e.target.value)}
                          placeholder="Uttarakhand"
                          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-700">PIN Code</label>
                        <input
                          type="text"
                          required
                          maxLength={6}
                          value={pincode}
                          onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                          placeholder="6 digits"
                          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-xs font-medium text-slate-700">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@gmail.com"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    {authView === "user-signup" ? "Set Password" : "Password"}
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={
                      authView === "user-signup"
                        ? "Create a password (min 4 chars)"
                        : "Enter your password"
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                {authView === "user-signup" && (
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Re-enter Password
                    </label>
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password to verify"
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                )}

                {error && (
                  <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  {authView === "user-login" ? "Login" : "Create User Profile & Continue"}
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}
