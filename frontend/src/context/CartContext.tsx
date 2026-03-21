import { createContext, useContext, useState, type ReactNode } from "react";
import type { CartItem } from "../types/CartItem";

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (bookID: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({children}: {children: ReactNode}) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Merge duplicate items by ID and update quantity/subtotal in place.
  const addToCart = (item: CartItem) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (prevItem) => prevItem.bookID === item.bookID
      );

      const updatedCart = prevCart.map((prevItem) =>
        prevItem.bookID === item.bookID
        ? {
          ...prevItem,
          bookQuantity: prevItem.bookQuantity + item.bookQuantity,
          subtotal:
            (prevItem.bookQuantity + item.bookQuantity) * prevItem.bookPrice,
          }
        : prevItem
      );

      return existingItem ? updatedCart : [...prevCart, item];
    });
  };

  // Remove a single item from cart state by its book ID.
  const removeFromCart = (bookID: number) => {
    setCart((prevCart) => prevCart.filter((prevItem) => prevItem.bookID !== bookID));
  }

  // Reset cart state after checkout or manual clear actions.
  const clearCart = () => {
    setCart(() => []);
  }

  return (
    <CartContext.Provider value={{cart, addToCart, removeFromCart, clearCart}}>
      {children}
    </CartContext.Provider>
  )
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }

  return context;
}