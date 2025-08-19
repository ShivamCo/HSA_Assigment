'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
  persist(
    (set, get) => ({
      cartItems: [],

      addToCart: (product, selectedColor, selectedSize) => {
        const prevItems = get().cartItems;

        
        const existingItemIndex = prevItems.findIndex(
          (item) =>
            item.productId === product.id &&
            item.color === selectedColor &&
            item.size === selectedSize
        );

        if (existingItemIndex >= 0) {
          const updatedItems = [...prevItems];
          updatedItems[existingItemIndex].quantity += 1;
          set({ cartItems: updatedItems });
          return;
        }

        
        const newItem = {
          id: `${product.id}-${selectedColor}-${selectedSize}`,
          productId: product.id,
          name: product.name,
          price: product.price,
          color: selectedColor,
          size: selectedSize,
          quantity: 1,
          imageUrl: product.imageUrl,
        };

        set({ cartItems: [...prevItems, newItem] });
      },

      removeFromCart: (itemId) => {
        set((state) => ({
          cartItems: state.cartItems.filter((item) => item.id !== itemId),
        }));
      },

      clearCart: () => set({ cartItems: [] }),
    }),
    {
      name: 'cart-storage', 
    }
  )
);

export default useCartStore;
