import { configureStore } from '@reduxjs/toolkit';
import productsReducer from '@/lib/redux/slices/productsSlice';
import ordersReducer from '@/lib/redux/slices/ordersSlice';
import inventoryReducer from '@/lib/redux/slices/inventorySlice';
import analyticsReducer from '@/lib/redux/slices/analyticsSlice';
import managersReducer from '@/lib/redux/slices/managersSlice';
import activityLogsReducer from '@/lib/redux/slices/activityLogsSlice';
import financialReducer from '@/lib/redux/slices/financialSlice';
import settingsReducer from '@/lib/redux/slices/settingsSlice';
import cartReducer from '@/lib/redux/slices/cartSlice';
import customerOrdersReducer from '@/lib/redux/slices/customerOrdersSlice';

export const store = configureStore({
  reducer: {
    products: productsReducer,
    orders: ordersReducer,
    inventory: inventoryReducer,
    analytics: analyticsReducer,
    managers: managersReducer,
    activityLogs: activityLogsReducer,
    financial: financialReducer,
    settings: settingsReducer,
    cart: cartReducer,
    customerOrders: customerOrdersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
