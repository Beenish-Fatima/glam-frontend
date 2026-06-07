const BASE_URL = "http://localhost:5000";

export const getImageUrl = (image) => {
  if (!image) {
    return "https://via.placeholder.com/300x300?text=GlamCart";
  }

  if (Array.isArray(image)) {
    image = image[0];
  }

  if (typeof image === "object") {
    image = image.url || image.path || image.filename || image.image || "";
  }

  if (!image || typeof image !== "string") {
    return "https://via.placeholder.com/300x300?text=GlamCart";
  }

  if (image.startsWith("http")) {
    return image;
  }

  if (image.startsWith("/uploads")) {
    return `${BASE_URL}${image}`;
  }

  if (image.startsWith("uploads")) {
    return `${BASE_URL}/${image}`;
  }

  return `${BASE_URL}${image.startsWith("/") ? image : `/${image}`}`;
};