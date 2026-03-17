import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem, Product } from '@/lib/types';

interface CartState {
  items: CartItem[];
  isHydrated: boolean;
}

const initialState: CartState = {
  items: [],
  isHydrated: false,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (
      state,
      action: PayloadAction<{ product: Product; size: string; color: string }>
    ) => {
      const { product, size, color } = action.payload;
      const existing = state.items.find(
        (i) =>
          i.product.id === product.id &&
          i.selectedSize === size &&
          i.selectedColor === color
      );
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          product,
          quantity: 1,
          selectedSize: size,
          selectedColor: color,
        });
      }
    },
    updateQuantity: (
      state,
      action: PayloadAction<{
        productId: string;
        size: string;
        color: string;
        quantity: number;
      }>
    ) => {
      const { productId, size, color, quantity } = action.payload;
      if (quantity <= 0) {
        state.items = state.items.filter(
          (i) =>
            !(
              i.product.id === productId &&
              i.selectedSize === size &&
              i.selectedColor === color
            )
        );
      } else {
        const item = state.items.find(
          (i) =>
            i.product.id === productId &&
            i.selectedSize === size &&
            i.selectedColor === color
        );
        if (item) {
          item.quantity = quantity;
        }
      }
    },
    removeItem: (
      state,
      action: PayloadAction<{ productId: string; size: string; color: string }>
    ) => {
      const { productId, size, color } = action.payload;
      state.items = state.items.filter(
        (i) =>
          !(
            i.product.id === productId &&
            i.selectedSize === size &&
            i.selectedColor === color
          )
      );
    },
    clearCart: (state) => {
      state.items = [];
    },
    hydrateCart: (state, action: PayloadAction<CartItem[]>) => {
      state.items = action.payload;
      state.isHydrated = true;
    },
  },
});

export const { addItem, updateQuantity, removeItem, clearCart, hydrateCart } =
  cartSlice.actions;

export default cartSlice.reducer;
