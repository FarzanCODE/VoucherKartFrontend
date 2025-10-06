import React, { useEffect, useState } from "react";
import { fetchCart, removeFromCart } from "../services/api";
import { COLORS } from "../theme";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const loadCart = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCart();
      setItems(data || []);
    } catch (err) {
      setError("Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleRemove = async (id) => {
    try {
      await removeFromCart(id);
      setItems((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setError("Failed to remove item");
    }
  };

  const total = items.reduce(
    (s, it) => s + (it.price || 0) * (it.quantity || 1),
    0
  );

  return (
    <div
      className="products-bg py-5"
      style={{
        background: `linear-gradient(120deg, ${COLORS.primaryDark} 0%, ${COLORS.primary} 60%, ${COLORS.accent} 100%)`,
        minHeight: "100vh",
      }}
    >
      <div className="container">
        <h2 className="text-center mb-4" style={{ color: COLORS.highlight }}>
          Your Cart
        </h2>
        {loading ? (
          <p className="text-center text-white">Loading...</p>
        ) : error ? (
          <div className="alert alert-danger">{error}</div>
        ) : items.length === 0 ? (
          <div className="text-center text-white">
            <p>No items in cart.</p>
            <button
              className="btn btn-light"
              onClick={() => navigate("/products")}
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div className="row g-4">
            <div className="col-12 col-md-8">
              {items.map((it) => (
                <div key={it.id} className="card mb-3">
                  <div className="row g-0 align-items-center">
                    <div className="col-3">
                      <img
                        src={it.image || "https://via.placeholder.com/150"}
                        alt={it.title}
                        className="img-fluid p-2"
                      />
                    </div>
                    <div className="col-6">
                      <div className="card-body">
                        <h5 className="card-title">{it.title}</h5>
                        <p className="card-text">{it.description}</p>
                        <p className="card-text">
                          <small className="text-muted">Code: {it.code}</small>
                        </p>
                      </div>
                    </div>
                    <div className="col-3 text-center">
                      <div className="p-3">
                        <p className="mb-1">Qty: {it.quantity || 1}</p>
                        <p className="fw-bold">₹{it.price || 0}</p>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleRemove(it.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="col-12 col-md-4">
              <div className="card p-3">
                <h5>Summary</h5>
                <p>Items: {items.length}</p>
                <p className="fw-bold">Total: ₹{total}</p>
                <button
                  className="btn btn-primary w-100"
                  onClick={() => alert("Checkout - to be implemented")}
                >
                  Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
