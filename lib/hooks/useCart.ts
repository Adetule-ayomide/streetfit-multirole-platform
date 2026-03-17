'use client';

import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@/lib/redux/hooks';
import {
  addItem as addCartItem,
  updateQuantity as updateCartQuantity,
  removeItem as removeCartItem,
  clearCart as clearCartAction,
  hydrateCart,
} from '@/lib/redux/slices/cartSlice';
import { Product } from '@/lib/types';

const CART_STORAGE_KEY = 'streetfit-cart';

export function useCart() {
  const dispatch = useAppDispatch();
  const { items, isHydrated } = useAppSelector((state) => state.cart);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        dispatch(hydrateCart(parsed));
      } else {
        dispatch(hydrateCart([]));
      }
    } catch {
      dispatch(hydrateCart([]));
    }
  }, [dispatch]);

  // Persist to localStorage
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, isHydrated]);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const addItem = (product: Product, size: string, color: string) => {
    dispatch(addCartItem({ product, size, color }));
  };

  const updateQuantity = (
    productId: string,
    size: string,
    color: string,
    quantity: number
  ) => {
    dispatch(updateCartQuantity({ productId, size, color, quantity }));
  };

  const removeItem = (productId: string, size: string, color: string) => {
    dispatch(removeCartItem({ productId, size, color }));
  };

  const clearCart = () => {
    dispatch(clearCartAction());
  };

  return {
    items,
    itemCount,
    subtotal,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    isHydrated,
  };
}
