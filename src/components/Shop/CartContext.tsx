import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Product, ProductVariant } from '../../data/products';

// Define the shape of an item in the cart
// It now includes variant-specific details like image and color
type CartItem = Product & {
  quantity: number;
  // Add variant-specific properties that you want to display in the cart
  selectedVariantImage?: string; // Image of the selected variant
  selectedVariantColor?: string; // Color of the selected variant
  selectedVariantSku?: string; // SKU of the selected variant
};

// Define the shape of the CartContext value
interface CartContextType {
  cartItems: CartItem[]; 
  addToCart: (product: Product, selectedVariant?: ProductVariant, quantity?: number) => void;
  removeFromCart: (id: number, variantSku?: string) => void; 
  updateQuantity: (id: number, newQuantity: number, variantSku?: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

// Create the Context with a default (initial) value.
const CartContext = createContext<CartContextType | undefined>(undefined);

// Custom hook to consume the CartContext
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

/*
 * Shared module-level store.
 * Astro islands render separate React roots, so each CartProvider instance
 * must stay in sync through this store + listener set instead of context.
 */
const STORAGE_KEY = "cart";
let sharedCart: CartItem[] | null = null;
const listeners = new Set<() => void>();

const loadFromStorage = (): CartItem[] => {
  if (typeof window === "undefined") return [];
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    console.error("Failed to parse cart from localStorage", e);
    return [];
  }
};

const commit = (items: CartItem[]) => {
  sharedCart = items;
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }
  listeners.forEach((cb) => cb());
};

// Cart Provider Component
interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    sharedCart ?? loadFromStorage()
  );

  useEffect(() => {
    if (sharedCart === null) {
      sharedCart = cartItems;
    }
    const sync = () => setCartItems(sharedCart ?? []);
    listeners.add(sync);
    return () => {
      listeners.delete(sync);
    };
  }, []);

  const mutate = (updater: (prev: CartItem[]) => CartItem[]) => {
    const next = updater(sharedCart ?? cartItems);
    setCartItems(next);
    commit(next);
  };

  // addToCart function updated to handle variants
  const addToCart = (
    product: Product,
    selectedVariant?: ProductVariant,
    quantity: number = 1
  ) => {
    mutate((prevItems) => {
      const itemIdentifier = selectedVariant?.sku
        ? `${product.id}-${selectedVariant.sku}`
        : `${product.id}`;

      const existingItem = prevItems.find((item) => {
        const existingItemIdentifier = item.selectedVariantSku
          ? `${item.id}-${item.selectedVariantSku}`
          : `${item.id}`;
        return existingItemIdentifier === itemIdentifier;
      });

      if (existingItem) {
        return prevItems.map((item) => {
          const currentItemIdentifier = item.selectedVariantSku
            ? `${item.id}-${item.selectedVariantSku}`
            : `${item.id}`;
          return currentItemIdentifier === itemIdentifier
            ? { ...item, quantity: item.quantity + quantity }
            : item;
        });
      } else {
        return [
          ...prevItems,
          {
            ...product,
            quantity,
            selectedVariantImage: selectedVariant?.images?.[0],
            selectedVariantColor: selectedVariant?.color,
            selectedVariantSku: selectedVariant?.sku,
          },
        ];
      }
    });
  };

  // removeFromCart updated to handle variants (by id + SKU)
  const removeFromCart = (id: number, variantSku?: string) => {
    mutate((prevItems) =>
      prevItems.filter((item) => {
        if (variantSku) {
          // If a SKU is provided, match both ID and SKU
          return !(item.id === id && item.selectedVariantSku === variantSku);
        }
        // If no SKU, match just ID (for products without variants or if you want to remove all variants of a product)
        return item.id !== id;
      })
    );
  };

  const updateQuantity = (id: number, newQuantity: number, variantSku?: string) => {
    const finalQuantity = Math.max(0, newQuantity);

    mutate((prevItems) =>
      prevItems
        .map((item) => {
          const itemIdentifier = item.selectedVariantSku
            ? `${item.id}-${item.selectedVariantSku}`
            : `${item.id}`;
          const targetIdentifier = variantSku ? `${id}-${variantSku}` : `${id}`;

          if (itemIdentifier === targetIdentifier) {
            if (finalQuantity < 1) return null;
            return { ...item, quantity: finalQuantity };
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  const clearCart = () => mutate(() => []);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const contextValue: CartContextType = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isCartOpen,
    openCart,
    closeCart,
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};