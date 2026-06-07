import { apiRequest } from "./api";

export const sendChatbotMessage = async ({
  message,
  messages = [],
  cartItems = [],
}) => {
  try {
    return await apiRequest("/chatbot/ai", {
      method: "POST",
      body: JSON.stringify({
        messages:
          messages.length > 0
            ? messages
            : [{ role: "user", content: message }],
        cartItems,
      }),
    });
  } catch (error) {
    return apiRequest("/chatbot", {
      method: "POST",
      body: JSON.stringify({
        message,
        cartItems,
      }),
    });
  }
};