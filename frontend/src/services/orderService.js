import { apiRequest } from "./api";

export const getOrders = async () => {
  return apiRequest("/orders");
};

export const getOrderById = async (id) => {
  return apiRequest(`/orders/${id}`);
};

export const createOrder = async (data) => {
  return apiRequest("/orders", {
    method: "POST",
    body: JSON.stringify(data),
  });
};

export const updateOrderStatus = async (id, status) => {
  return apiRequest(`/orders/${id}/status`, {
    method: "PUT",
    body: JSON.stringify({ status }),
  });
};

export const deleteOrder = async (id) => {
  return apiRequest(`/orders/${id}`, {
    method: "DELETE",
  });
};