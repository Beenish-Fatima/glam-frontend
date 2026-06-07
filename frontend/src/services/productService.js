import { apiRequest } from "./api";

export const getProducts = async (query = "") => {
  return apiRequest(`/products${query}`);
};

export const getFeaturedProducts = async () => {
  return apiRequest("/products?featured=true");
};

export const getProductById = async (id) => {
  return apiRequest(`/products/${id}`);
};

export const createProduct = async (formData) => {
  return apiRequest("/products", {
    method: "POST",
    body: formData,
  });
};

export const updateProduct = async (id, formData) => {
  return apiRequest(`/products/${id}`, {
    method: "PUT",
    body: formData,
  });
};

export const deleteProduct = async (id) => {
  return apiRequest(`/products/${id}`, {
    method: "DELETE",
  });
};