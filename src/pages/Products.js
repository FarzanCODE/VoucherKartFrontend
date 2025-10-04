import React, { useEffect, useState } from "react";
import SlideCarousel from "../components/SlideCarousel";
import VoucherCard from "../components/VoucherCard";
import { fetchProducts } from "../services/api";
import { COLORS } from "../theme";

const Products = () => {
  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    const results = await fetchProducts();
    setProducts(results);
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div
      className="products-bg py-4 px-1 px-md-3 min-vh-100"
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
          Buy Vouchers
        </h1>
        <div className="row g-4 justify-content-center">
          {products.length === 0 ? (
            <div className="text-center my-5">
              <p className="fs-4" style={{ color: COLORS.highlight }}>
                No vouchers available at the moment.
              </p>
            </div>
          ) : (
            products.map((product, index) => (
              <div key={index} className="col-12 col-md-10 col-lg-8">
                <VoucherCard voucher={product} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
