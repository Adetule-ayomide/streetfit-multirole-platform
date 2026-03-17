import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Order } from '@/lib/types';

interface CustomerOrdersState {
  orders: Order[];
  isHydrated: boolean;
}

const initialState: CustomerOrdersState = {
  orders: [],
  isHydrated: false,
};

const customerOrdersSlice = createSlice({
  name: 'customerOrders',
  initialState,
  reducers: {
    addOrder: (state, action: PayloadAction<Order>) => {
      state.orders.unshift(action.payload);
    },
    updateOrderStatus: (
      state,
      action: PayloadAction<{
        orderId: string;
        status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'failed';
        failureReason?: string;
      }>
    ) => {
      const { orderId, status, failureReason } = action.payload;
      const order = state.orders.find((o) => o.id === orderId);
      if (order) {
        order.status = status;
        if (failureReason) {
          order.failureReason = failureReason;
        }
      }
    },
    hydrateOrders: (state, action: PayloadAction<Order[]>) => {
      state.orders = action.payload;
      state.isHydrated = true;
    },
  },
});

export const { addOrder, updateOrderStatus, hydrateOrders } =
  customerOrdersSlice.actions;

export default customerOrdersSlice.reducer;
