import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ActivityLog } from '@/lib/types';

interface ActivityLogsState {
  logs: ActivityLog[];
  loading: boolean;
  error: string | null;
}

const initialState: ActivityLogsState = {
  logs: [
    {
      id: 'log-1',
      action: 'product_created',
      performedBy: 'admin@streetfit.com',
      role: 'admin',
      timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      description: 'Created product: Urban Hoodie',
      metadata: { productId: 'prod-1', productName: 'Urban Hoodie' },
    },
    {
      id: 'log-2',
      action: 'order_updated',
      performedBy: 'john@streetfit.com',
      role: 'manager',
      timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
      description: 'Updated order status to shipped',
      metadata: { orderId: 'order-123', status: 'shipped' },
    },
    {
      id: 'log-3',
      action: 'stock_adjusted',
      performedBy: 'admin@streetfit.com',
      role: 'admin',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      description: 'Adjusted stock for Classic Tee',
      metadata: { productId: 'prod-5', adjustment: 50 },
    },
  ],
  loading: false,
  error: null,
};

const activityLogsSlice = createSlice({
  name: 'activityLogs',
  initialState,
  reducers: {
    addLog: (state, action: PayloadAction<ActivityLog>) => {
      state.logs.unshift(action.payload);
    },
    setLogs: (state, action: PayloadAction<ActivityLog[]>) => {
      state.logs = action.payload;
    },
    clearLogs: (state) => {
      state.logs = [];
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { addLog, setLogs, clearLogs, setLoading, setError } =
  activityLogsSlice.actions;

export default activityLogsSlice.reducer;
