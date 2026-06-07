import { createContext, useContext, useState } from "react";
import { loginUser, registerUser } from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser =
      localStorage.getItem("glamcart_user") ||
      localStorage.getItem("user");

    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch {
        return null;
      }
    }

    return null;
  });

  const login = async (email, password) => {
    const data = await loginUser(email, password);

    console.log("LOGIN RESPONSE:", data);

    const token =
      data.token ||
      data.accessToken ||
      data.jwt ||
      data.data?.token ||
      data.user?.token;

    const loggedInUser =
      data.user ||
      data.data?.user ||
      {
        id: data.id || data._id,
        name: data.name,
        email: data.email,
        role: data.role,
      };

    if (token) {
      localStorage.setItem("token", token);
      localStorage.setItem("glamcart_token", token);
    }

    localStorage.setItem("glamcart_user", JSON.stringify(loggedInUser));

    setUser(loggedInUser);

    return data;
  };

  const register = async (userData) => {
    const data = await registerUser(userData);
    return data;
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("glamcart_token");
    localStorage.removeItem("glamcart_user");
    localStorage.removeItem("user");

    setUser(null);
  };

  const isAuthenticated = !!user;

  const value = {
    user,
    setUser,
    login,
    register,
    logout,
    isAuthenticated,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};

export default AuthContext;