'use client';

import { useState, useContext, useEffect } from 'react';
import ProductDetails from '@/components/ProductDetails';
import RecentlyViewed from '@/components/RecentlyViewed';
import useCartStore from '@/store/cartStore';
import useRecentlyViewedStore from '@/store/recentlyViewedStore';

export default function ProductDetailsWrapper({ product }) {
    const { cartItems, addToCart, removeFromCart, clearCart } = useCartStore();
  
  const addRecentlyViewed = useRecentlyViewedStore((state) => state.addRecentlyViewed);

  // BUG 1: No default color selected (Fixed)
 const [selectedColor, setSelectedColor] = useState(product.variants[0]?.color || '');
  const [selectedSize, setSelectedSize] = useState(product.variants[0]?.sizes[0] || '');

  // BUG 2: Always shows first variant's sizes regardless of selected color (fixed)
  const [availableSizesForColor, setAvailableSizesForColor] = useState( product.variants[0]?.sizes || []);

  // BUG 6: Empty dependency array - won't reset when color changes
  useEffect(() => {
    setSelectedSize('');
  }, []);

  // BUG 5: Only checks size, not color
  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size.');
      return;
    }
    addToCart(product, selectedColor, selectedSize);
  };

  useEffect(() => {
    const variant = product.variants.find((v) => v.color === selectedColor);
    if (variant) {
      setAvailableSizesForColor(variant.sizes);
      setSelectedSize(variant.sizes[0]);
    } else {
      setAvailableSizesForColor([]);
      setSelectedSize('');
    }
  }, [selectedColor, product.variants]);

   useEffect(() => {
    if (product) {
      addRecentlyViewed(product);
    }
  }, [product, addRecentlyViewed]);

  return (
    <>
      <ProductDetails
        product={product}
        selectedColor={selectedColor}
        selectedSize={selectedSize}
        onColorSelect={setSelectedColor}
        onSizeSelect={setSelectedSize}
        onAddToCart={handleAddToCart}
        availableSizesForColor={availableSizesForColor}
      />
      <RecentlyViewed />
    </>
  );
}