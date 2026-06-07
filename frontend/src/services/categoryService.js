import { apiRequest } from "./api";

export const getCategories = async () => {
  return apiRequest("/categories");
};

export const getCategoryById = async (id) => {
  return apiRequest(`/categories/${id}`);
};

export const createCategory = async (data) => {
  const isFormData = data instanceof FormData;

  return apiRequest("/categories", {
    method: "POST",
    body: isFormData ? data : JSON.stringify(data),
  });
};

export const updateCategory = async (id, data) => {
  const isFormData = data instanceof FormData;

  return apiRequest(`/categories/${id}`, {
    method: "PUT",
    body: isFormData ? data : JSON.stringify(data),
  });
};

export const deleteCategory = async (id) => {
  return apiRequest(`/categories/${id}`, {
    method: "DELETE",
  });
};