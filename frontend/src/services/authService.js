import { apiRequest } from "./api";

export const loginUser = async (payload) => {
  return apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
};

export const registerUser = async (payload) => {
  return apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
};

export const getLoggedInUser = async () => {
  return apiRequest("/auth/profile");
};