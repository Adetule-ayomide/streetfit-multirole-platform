import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface InventoryItem {
  productId: string;
  stock: number;
  lastUpdated: string;
}

interface InventoryState {
  items: InventoryItem[];
  loading: boolean;
  error: string | null;
}

const initialState: InventoryState = {
  items: [],
  loading: false,
  error: null,
};

const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {
    setInventory: (state, action: PayloadAction<InventoryItem[]>) => {
      state.items = action.payload;
    },
    updateStock: (
      state,
      action: PayloadAction<{ productId: string; quantity: number }>
    ) => {
      const item = state.items.find((i) => i.productId === action.payload.productId);
      if (item) {
        item.stock = Math.max(0, action.payload.quantity);
        item.lastUpdated = new Date().toISOString();
      } else {
        state.items.push({
          productId: action.payload.productId,
          stock: Math.max(0, action.payload.quantity),
          lastUpdated: new Date().toISOString(),
        });
      }
    },
    reduceStock: (
      state,
      action: PayloadAction<{ productId: string; quantity: number }>
    ) => {
      const item = state.items.find((i) => i.productId === action.payload.productId);
      if (item) {
        item.stock = Math.max(0, item.stock - action.payload.quantity);
        item.lastUpdated = new Date().toISOString();
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setInventory,
  updateStock,
  reduceStock,
  setLoading,
  setError,
} = inventorySlice.actions;

export default inventorySlice.reducer;
