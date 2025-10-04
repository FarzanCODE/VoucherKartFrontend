import React from "react";
import { COLORS } from "../theme";

function VoucherCard({ voucher }) {
  return (
    <div
      className="voucher-card-container card mb-4"
      style={{
        background: `linear-gradient(100deg, ${COLORS.highlight} 60%, #e0e7ef 100%)`,
        boxShadow:
          "0 8px 32px 0 rgba(21,77,113,0.18), 0 1.5px 6px 0 rgba(28,110,164,0.10)",
        border: "none",
        borderRadius: 20,
        transform: "translateY(0)",
        transition: "box-shadow 0.3s, transform 0.3s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          "0 16px 48px 0 rgba(21,77,113,0.28), 0 3px 12px 0 rgba(28,110,164,0.18)";
        e.currentTarget.style.transform = "translateY(-4px) scale(1.01)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow =
          "0 8px 32px 0 rgba(21,77,113,0.18), 0 1.5px 6px 0 rgba(28,110,164,0.10)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div className="row g-0 align-items-center">
        <div className="col-md-4 d-flex justify-content-center align-items-center voucher-img-col">
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80"
            alt="Voucher"
            className="img-fluid voucher-img"
            style={{ boxShadow: "0 4px 16px 0 rgba(51,161,224,0.18)" }}
          />
        </div>
        <div className="col-md-8">
          <div className="card-body d-flex flex-column h-100 justify-content-between">
            <div>
              <h5
                className="card-title fw-bold fs-3 mb-2"
                style={{ color: COLORS.primaryDark }}
              >
                {voucher.productName}
              </h5>
              <p
                className="card-text fs-5 mb-3"
                style={{ color: COLORS.primary }}
              >
                {voucher.description}
              </p>
            </div>
            <div className="d-flex flex-column flex-md-row align-items-md-center gap-3 mt-4">
              <span
                className="badge fs-6 px-3 py-2 mb-2 mb-md-0"
                style={{
                  background: COLORS.primary,
                  color: COLORS.white,
                  fontSize: "1rem",
                  letterSpacing: 1,
                }}
              >
                Price: ₹{voucher.price}
              </span>
              {/* <span
                className="badge fs-6 px-3 py-2 mb-2 mb-md-0"
                style={{
                  background: COLORS.accent,
                  color: COLORS.primaryDark,
                  fontSize: "1rem",
                  letterSpacing: 1,
                }}
              >
                Discount: {voucher.discount}%
              </span> */}
              <button
                className="btn btn-lg px-4 ms-md-auto"
                style={{
                  background: COLORS.success,
                  color: COLORS.white,
                  fontWeight: 600,
                  boxShadow: "0 2px 8px 0 rgba(21,77,113,0.12)",
                  border: "none",
                  borderRadius: 8,
                  letterSpacing: 1,
                }}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VoucherCard;
