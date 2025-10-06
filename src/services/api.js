import axios from "axios";
import axiosInstance from "./axiosInstance";

export const registerUser = async (userData) => {
  const response = await axiosInstance.post("/user/register", userData);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await axiosInstance.post("/user/login", credentials);
  return response.data;
};

export const fetchProducts = async () => {
  try {
    const response = await axiosInstance.get("/products");
    console.debug("Fetched products:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
  }
  return [];
};

export const addProduct = async (productData) => {
  try {
    const response = await axiosInstance.post("/product/add", productData);
    console.log("Product added:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error adding product:", error);
    throw error;
  }
};

export const fetchCart = async () => {
  try {
    const response = await axiosInstance.get("/cart");
    return response.data;
  } catch (error) {
    console.error("Error fetching cart:", error);
    return [];
  }
};

export const removeFromCart = async (itemId) => {
  try {
    const response = await axiosInstance.delete(`/cart/${itemId}`);
    return response.data;
  } catch (error) {
    console.error("Error removing from cart:", error);
    throw error;
  }
};
