import { useEffect, useState } from "react";

const USERS_STORAGE_KEY = "pahadi_registered_users_v1";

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

export default function LoginModal({ isOpen, reason, onClose, user, onLogin, onLogout }) {
  const [mode, setMode] = useState("login");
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
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setError("");
      setPassword("");
      setConfirmPassword("");
      setMode("login");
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

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError("");
    setPassword("");
    setConfirmPassword("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const normalizedEmail = email.trim().toLowerCase();
    const registeredUsers = readRegisteredUsers();

    if (mode === "signup") {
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
        setError("An account with this email already exists. Please log in instead.");
        return;
      }

      const savedAddress = {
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
        address: savedAddress,
      };

      saveRegisteredUsers([...registeredUsers, newProfile]);

      const { password: _hidden, ...sessionUser } = newProfile;
      onLogin(sessionUser);
      return;
    }

    if (!normalizedEmail || !password) {
      setError("Please enter your registered email and password.");
      return;
    }

    const matchedUser = registeredUsers.find(
      (u) => u.email.toLowerCase() === normalizedEmail
    );

    if (!matchedUser) {
      setError(
        "No account found with this email. Click 'Sign Up' above or below to create your profile."
      );
      return;
    }

    if (matchedUser.password !== password) {
      setError("Incorrect password. Please try again.");
      return;
    }

    const { password: _hidden, ...sessionUser } = matchedUser;
    onLogin(sessionUser);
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
          maxWidth: "30rem",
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
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            {user
              ? "Your Profile & Address"
              : mode === "login"
                ? "Login to Pahadi Bazaar"
                : "Create Your Profile"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-2 py-1 text-sm font-medium text-slate-500 hover:bg-slate-100"
          >
            Close
          </button>
        </div>

        {user ? (
          <div className="mt-4 space-y-4">
            <div className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
              <p>
                <span className="text-xs font-semibold uppercase text-slate-500">Name:</span>{" "}
                <span className="font-semibold text-slate-900">{user.name}</span>
              </p>
              {user.age && (
                <p>
                  <span className="text-xs font-semibold uppercase text-slate-500">Age:</span>{" "}
                  <span className="text-slate-800">{user.age}</span>
                </p>
              )}
              {user.phone && (
                <p>
                  <span className="text-xs font-semibold uppercase text-slate-500">Phone:</span>{" "}
                  <span className="text-slate-800">{user.phone}</span>
                </p>
              )}
              <p>
                <span className="text-xs font-semibold uppercase text-slate-500">Email:</span>{" "}
                <span className="text-slate-800">{user.email}</span>
              </p>
              {user.address?.line1 && (
                <p className="pt-1 border-t border-slate-200">
                  <span className="text-xs font-semibold uppercase text-slate-500">
                    Address:
                  </span>{" "}
                  <span className="text-slate-800">
                    {user.address.line1}, {user.address.city}, {user.address.state} -{" "}
                    {user.address.pincode}
                  </span>
                </p>
              )}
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
                  onLogout();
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

            <div className="mt-4 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => switchMode("login")}
                className={`rounded-lg py-1.5 text-xs font-semibold transition ${
                  mode === "login" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => switchMode("signup")}
                className={`rounded-lg py-1.5 text-xs font-semibold transition ${
                  mode === "signup" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"
                }`}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
              {mode === "signup" && (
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
                      <label className="block text-xs font-medium text-slate-700">City / Town</label>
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
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  {mode === "signup" ? "Set Password" : "Password"}
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={
                    mode === "signup" ? "Create a password (min 4 chars)" : "Enter your password"
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              {mode === "signup" && (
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
                {mode === "login" ? "Login" : "Create Profile & Continue"}
              </button>

              {mode === "login" && (
                <p className="text-center text-xs text-slate-500">
                  Don&apos;t have a profile yet?{" "}
                  <button
                    type="button"
                    onClick={() => switchMode("signup")}
                    className="font-semibold text-emerald-700 hover:underline"
                  >
                    Sign Up first
                  </button>
                </p>
              )}
            </form>
          </>
        )}
      </div>
    </div>
  );
}
