import { createContext, useContext, useState, useEffect } from "react";

// Create wishlist context
const WishlistContext = createContext();

// Provide wishlist data to the application
export function WishlistProvider({ children }) {
  // Load saved wishlist from localStorage
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      const savedWishlist = localStorage.getItem("kainaat-wishlist");
      return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch {
      return [];
    }
  });

  // Save wishlist whenever it changes
  useEffect(() => {
    localStorage.setItem(
      "kainaat-wishlist",
      JSON.stringify(wishlistItems)
    );
  }, [wishlistItems]);

  // Add a product or remove it if it is already wishlisted
  function toggleWishlist(product) {
    setWishlistItems((previousItems) => {
      const alreadyExists = previousItems.some(
        (item) => item.id === product.id
      );

      if (alreadyExists) {
        return previousItems.filter(
          (item) => item.id !== product.id
        );
      }

      return [...previousItems, product];
    });
  }

  // Remove a product from wishlist
  function removeFromWishlist(productId) {
    setWishlistItems((previousItems) =>
      previousItems.filter((item) => item.id !== productId)
    );
  }

  // Check whether a product is wishlisted
  function isWishlisted(productId) {
    return wishlistItems.some((item) => item.id === productId);
  }

  // Number of wishlist products
  const wishlistCount = wishlistItems.length;

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        toggleWishlist,
        removeFromWishlist,
        isWishlisted,
        wishlistCount,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

// Custom hook to access wishlist features
export function useWishlist() {
  return useContext(WishlistContext);
}