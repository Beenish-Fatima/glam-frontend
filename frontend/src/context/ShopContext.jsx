import { createContext, useContext, useEffect, useMemo, useState } from "react";

const ShopContext = createContext(null);

const CART_KEY = "glamcart_cart";
const WISHLIST_KEY = "glamcart_wishlist";

const getProductId = (product) => product?._id || product?.id;

export const ShopProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem(CART_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlistItems, setWishlistItems] = useState(() => {
    const saved = localStorage.getItem(WISHLIST_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const addToCart = (product, quantity = 1) => {
    if (!product) return;

    const productId = getProductId(product);
    if (!productId) return;

    setCartItems((prev) => {
      const existing = prev.find((item) => getProductId(item) === productId);

      if (existing) {
        return prev.map((item) =>
          getProductId(item) === productId
            ? { ...item, quantity: Number(item.quantity || 1) + quantity }
            : item
        );
      }

      return [
        ...prev,
        {
          ...product,
          quantity,
        },
      ];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) =>
      prev.filter((item) => getProductId(item) !== productId)
    );
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((prev) =>
      prev.map((item) =>
        getProductId(item) === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const toggleWishlist = (product) => {
    if (!product) return;

    const productId = getProductId(product);
    if (!productId) return;

    setWishlistItems((prev) => {
      const exists = prev.some((item) => getProductId(item) === productId);

      if (exists) {
        return prev.filter((item) => getProductId(item) !== productId);
      }

      return [...prev, product];
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlistItems((prev) =>
      prev.filter((item) => getProductId(item) !== productId)
    );
  };

  const isInWishlist = (productId) => {
    if (!productId) return false;

    return wishlistItems.some((item) => getProductId(item) === productId);
  };

  const cartCount = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + Number(item.quantity || 1),
      0
    );
  }, [cartItems]);

  const wishlistCount = wishlistItems.length;

  const cartTotal = useMemo(() => {
    return cartItems.reduce(
      (total, item) =>
        total + Number(item.price || 0) * Number(item.quantity || 1),
      0
    );
  }, [cartItems]);

  return (
    <ShopContext.Provider
      value={{
        cartItems,
        wishlistItems,
        cartCount,
        wishlistCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        removeFromWishlist,
        isInWishlist,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error("useShop must be used inside ShopProvider");
  }

  return context;
};