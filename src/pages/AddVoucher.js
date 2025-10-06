import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addProduct } from "../services/api";
import { COLORS } from "../theme";
import { useAuth } from "../context/AuthProvider";

function AddVoucher() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    code: "",
    price: "",
    imageUrl: "",
    quantity: "",
    productDetails: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const auth = useAuth();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    console.log(auth.user.userId);
    try {
      const payload = {
        productName: form.title,
        description: form.description,
        code: form.code,
        price: Number(form.price) || 0,
        categoryId: "686f398c98a20fdd0830110c",
        quantity: Number(form.quantity) || 0,
        productDetails: form.productDetails || "",
        sellerId: auth.user.userId,
      };
      await addProduct(payload);
      alert("Voucher added successfully");
      navigate("/products");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to add voucher");
      setLoading(false);
    }
  };

  return (
    <div
      className="home-bg min-vh-100 d-flex align-items-center justify-content-center py-5"
      style={{
        background: `linear-gradient(120deg, ${COLORS.primaryDark} 0%, ${COLORS.primary} 60%, ${COLORS.accent} 100%)`,
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div
              className="card p-4 shadow-lg border-0"
              style={{
                borderRadius: 20,
                background: `linear-gradient(100deg, #fff 70%, ${COLORS.highlight} 100%)`,
                boxShadow: "0 8px 32px 0 rgba(21,77,113,0.18)",
              }}
            >
              <h2
                className="text-center mb-3"
                style={{ color: COLORS.primaryDark }}
              >
                Add Voucher
              </h2>
              {error && <div className="alert alert-danger">{error}</div>}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Title</label>
                  <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    className="form-control"
                    rows={3}
                    required
                  />
                </div>
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <label className="form-label">Voucher Code</label>
                    <input
                      name="code"
                      value={form.code}
                      onChange={handleChange}
                      className="form-control"
                      required
                    />
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="form-label">Price (in ₹)</label>
                    <input
                      name="price"
                      value={form.price}
                      onChange={handleChange}
                      type="number"
                      min="0"
                      max="100"
                      className="form-control"
                      required
                    />
                  </div>
                </div>
                <div className="mb-3 mt-3">
                  <label className="form-label">Image URL (optional)</label>
                  <input
                    name="imageUrl"
                    value={form.imageUrl}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="https://..."
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Quantity</label>
                  <input
                    name="quantity"
                    value={form.quantity}
                    onChange={handleChange}
                    type="number"
                    min="0"
                    className="form-control"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Product Details</label>
                  <textarea
                    name="productDetails"
                    value={form.productDetails}
                    onChange={handleChange}
                    className="form-control"
                    rows={2}
                  />
                </div>
                {form.imageUrl && (
                  <div className="mb-3 text-center">
                    <img
                      src={form.imageUrl}
                      alt="preview"
                      style={{ maxWidth: "100%", borderRadius: 8 }}
                    />
                  </div>
                )}
                <button
                  className="btn btn-lg w-100 fw-semibold"
                  style={{
                    background: COLORS.primary,
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                  }}
                  disabled={loading}
                >
                  {loading ? "Adding..." : "Add"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddVoucher;
