import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import SlideCarousel from "../components/SlideCarousel";
import { COLORS } from "../theme";

function Home() {
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  useEffect(() => {
    const checkToken = () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Please log in to access the dashboard.");
        navigate("/login");
        return;
      }
      try {
        const decoded = jwtDecode(token);
        const currentTime = Date.now() / 1000; // Current time in seconds
        if (decoded.exp < currentTime) {
          setError("Your session has expired. Please log in again.");
          localStorage.removeItem("token");
          navigate("/login");
        }
      } catch (err) {
        setError("Invalid token. Please log in again.");
        localStorage.removeItem("token");
        navigate("/login");
      }
    };
    checkToken();
  }, [navigate]);

  const handleApiCall = (apiName) => {
    alert(`Calling ${apiName} API (to be implemented)`);
    // Future: Add axios calls to /api/products, /api/transactions, etc.
  };

  const openProductsPage = () => {
    try {
      navigate("/products");
      console.debug("navigated to product page");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      className="home-bg min-vh-100 py-5 px-2 px-md-0 d-flex align-items-center justify-content-center"
      style={{
        background: `linear-gradient(120deg, ${COLORS.primaryDark} 0%, ${COLORS.primary} 60%, ${COLORS.accent} 100%)`,
        minHeight: "100vh",
      }}
    >
      <div className="container-fluid">
        <h1
          className="text-center mb-4 fw-bold display-3"
          style={{
            color: COLORS.highlight,
            textShadow: `0 4px 24px ${COLORS.primaryDark}55, 0 1.5px 6px ${COLORS.primary}33`,
            letterSpacing: 2,
          }}
        >
          Explore VoucherKart
        </h1>
        {error && (
          <div
            className="alert alert-danger mx-auto w-100 w-md-50"
            role="alert"
          >
            {error}
          </div>
        )}
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">
            <div
              className="card shadow-lg p-4 border-0 home-card"
              style={{
                borderRadius: 24,
                background: `linear-gradient(100deg, #fff 70%, ${COLORS.highlight} 100%)`,
                boxShadow:
                  "0 8px 32px 0 rgba(21,77,113,0.18), 0 1.5px 6px 0 rgba(28,110,164,0.10)",
              }}
            >
              <div className="row justify-content-center mb-4">
                <div className="col-12 col-md-10 col-lg-8">
                  <div className="carousel-home-wrapper rounded-4 overflow-hidden shadow-sm">
                    <SlideCarousel />
                  </div>
                </div>
              </div>
              <div className="d-flex flex-wrap justify-content-center gap-3 mt-3">
                <button
                  className="btn btn-lg px-4 fw-semibold"
                  style={{
                    background: COLORS.primary,
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    letterSpacing: 1,
                    boxShadow: "0 2px 8px 0 rgba(28,110,164,0.12)",
                  }}
                  onClick={() => openProductsPage()}
                >
                  View Products
                </button>
                <button
                  className="btn btn-lg px-4 fw-semibold"
                  style={{
                    background: COLORS.primary,
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    letterSpacing: 1,
                    boxShadow: "0 2px 8px 0 rgba(28,110,164,0.12)",
                  }}
                  onClick={() => handleApiCall("Transactions")}
                >
                  View Transactions
                </button>
                <button
                  className="btn btn-lg px-4 fw-semibold"
                  style={{
                    background: COLORS.primary,
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    letterSpacing: 1,
                    boxShadow: "0 2px 8px 0 rgba(28,110,164,0.12)",
                  }}
                  onClick={() => handleApiCall("Cart")}
                >
                  View Cart
                </button>
                <button
                  className="btn btn-lg px-4 fw-semibold"
                  style={{
                    background: COLORS.primary,
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    letterSpacing: 1,
                    boxShadow: "0 2px 8px 0 rgba(28,110,164,0.12)",
                  }}
                  onClick={() => handleApiCall("Orders")}
                >
                  View Orders
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
