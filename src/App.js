import React, { useEffect, useRef } from "react";
import { COLORS } from "./theme";
import { Routes, Route, Link } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import PrivateRoute from "./components/PrivateRoute";
import Products from "./pages/Products";
import AddVoucher from "./pages/AddVoucher";
import Cart from "./pages/Cart";
import AuthProvider from "./context/AuthProvider";
import { useAuth } from "./context/AuthProvider";

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

function AppContent() {
  const { token, logoutAction, user } = useAuth();
  const isLoggedIn = !!token;
  const [showProfileDropdown, setShowProfileDropdown] = React.useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div>
      <nav
        className="navbar navbar-expand-lg shadow-sm"
        style={{
          background: `linear-gradient(90deg, ${COLORS.primaryDark} 60%, ${COLORS.primary} 100%)`,
          borderBottom: `4px solid ${COLORS.accent}`,
        }}
      >
        <div className="container">
          <Link
            className="navbar-brand fw-bold"
            to="/"
            style={{
              color: COLORS.highlight,
              fontSize: "2rem",
              letterSpacing: 1,
            }}
          >
            VoucherKart
          </Link>
          <div className="navbar-nav ms-auto gap-2 align-items-center">
            {isLoggedIn ? (
              <div ref={profileRef} className="position-relative">
                <button
                  className="btn"
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={showProfileDropdown}
                  onClick={() => setShowProfileDropdown((s) => !s)}
                  style={{
                    background: "transparent",
                    border: "none",
                    padding: "0.25rem 0.5rem",
                  }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      background: COLORS.highlight,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: COLORS.primaryDark,
                      fontSize: "1.2rem",
                      fontWeight: "bold",
                      border: `2px solid ${COLORS.accent}`,
                    }}
                  >
                    {user?.email?.[0]?.toUpperCase() ||
                      localStorage.getItem("username")?.[0]?.toUpperCase() ||
                      "U"}
                  </div>
                </button>
                <ul
                  className={`dropdown-menu dropdown-menu-end ${
                    showProfileDropdown ? "show" : ""
                  }`}
                  style={{
                    background: COLORS.highlight,
                    border: `1px solid ${COLORS.accent}`,
                    right: 0,
                    left: "auto",
                  }}
                >
                  <li>
                    <Link
                      className="dropdown-item fw-semibold"
                      to="/profile"
                      onClick={() => setShowProfileDropdown(false)}
                      style={{ color: COLORS.primaryDark }}
                    >
                      <i className="bi bi-person-circle me-2"></i>Profile
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item fw-semibold"
                      to="/settings"
                      onClick={() => setShowProfileDropdown(false)}
                      style={{ color: COLORS.primaryDark }}
                    >
                      <i className="bi bi-gear me-2"></i>Settings
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item fw-semibold"
                      to="/about"
                      onClick={() => setShowProfileDropdown(false)}
                      style={{ color: COLORS.primaryDark }}
                    >
                      <i className="bi bi-info-circle me-2"></i>About
                    </Link>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <button
                      className="dropdown-item fw-semibold"
                      onClick={() => {
                        setShowProfileDropdown(false);
                        logoutAction();
                      }}
                      style={{ color: COLORS.primaryDark }}
                    >
                      <i className="bi bi-box-arrow-right me-2"></i>Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <>
                <Link
                  className="nav-link fw-semibold"
                  to="/register"
                  style={{ color: COLORS.highlight, fontSize: "1.1rem" }}
                >
                  Register
                </Link>
                <Link
                  className="nav-link fw-semibold"
                  to="/login"
                  style={{ color: COLORS.highlight, fontSize: "1.1rem" }}
                >
                  Login
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />
        <Route
          path="/products"
          element={
            <PrivateRoute>
              <Products />
            </PrivateRoute>
          }
        />
        <Route
          path="/add-voucher"
          element={
            <PrivateRoute>
              <AddVoucher />
            </PrivateRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <PrivateRoute>
              <Cart />
            </PrivateRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
