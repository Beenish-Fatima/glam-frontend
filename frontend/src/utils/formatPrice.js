export const formatPrice = (price) => {
  if (!price && price !== 0) return "PKR 0";

  return `PKR ${Number(price).toLocaleString("en-PK")}`;
};