import { apiRequest } from "./api";

export const getCMSPages = async () => {
  return apiRequest("/cmspages");
};

export const getCMSPageBySlug = async (slug) => {
  return apiRequest(`/cmspages/${slug}`);
};

export const getCMSPageById = async (id) => {
  return apiRequest(`/cmspages/${id}`);
};

export const createCMSPage = async (data) => {
  return apiRequest("/cmspages", {
    method: "POST",
    body: JSON.stringify(data),
  });
};

export const updateCMSPage = async (id, data) => {
  return apiRequest(`/cmspages/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
};

export const deleteCMSPage = async (id) => {
  return apiRequest(`/cmspages/${id}`, {
    method: "DELETE",
  });
};