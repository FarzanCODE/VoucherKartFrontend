import { useContext, createContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";
const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const navigate = useNavigate();

  const loginAction = async (formData) => {
    try {
      const response = await loginUser(formData);
      if (!response.token) {
        throw new Error(response.message || "Login failed");
      }
      localStorage.setItem("token", response.token);
      setToken(response.token);
      const userData = {
        email: response.email,
        userId: response.userId,
      };
      setUser(userData);
      navigate("/", { replace: true });
      return {
        status: "success",
      };
    } catch (err) {
      console.error("Login error:", err);
      return {
        status: "failed",
      };
    }
  };

  const logoutAction = () => {
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ token, user, loginAction, logoutAction }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

export const useAuth = () => {
  return useContext(AuthContext);
};
