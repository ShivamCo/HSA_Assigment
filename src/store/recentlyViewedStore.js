'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useRecentlyViewedStore = create(
  persist(
    (set, get) => ({
      viewedItems: [],

      addRecentlyViewed: (product) => {
        const prev = get().viewedItems;

        const filtered = prev.filter((item) => item.id !== product.id);

        const updated = [product, ...filtered];
       
        set({ viewedItems: updated.slice(0, 3) });
      },
    }),
    {
      name: 'recently-viewed-storage', 
      storage: typeof window !== 'undefined' ? localStorage : undefined, 
    }
  )
);

export default useRecentlyViewedStore;
