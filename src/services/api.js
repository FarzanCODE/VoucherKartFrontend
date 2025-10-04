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
