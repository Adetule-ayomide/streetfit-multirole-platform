import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface AnalyticsData {
  todayRevenue: number;
  weeklyRevenue: number;
  todayOrders: number;
  totalProducts: number;
  pendingOrders: number;
  lowStockItems: number;
  topSellingProducts: Array<{
    id: string;
    name: string;
    sales: number;
  }>;
}

interface AnalyticsState {
  data: AnalyticsData;
  loading: boolean;
  error: string | null;
}

const initialState: AnalyticsState = {
  data: {
    todayRevenue: 0,
    weeklyRevenue: 0,
    todayOrders: 0,
    totalProducts: 0,
    pendingOrders: 0,
    lowStockItems: 0,
    topSellingProducts: [],
  },
  loading: false,
  error: null,
};

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {
    setAnalyticsData: (state, action: PayloadAction<AnalyticsData>) => {
      state.data = action.payload;
    },
    updateTodayRevenue: (state, action: PayloadAction<number>) => {
      state.data.todayRevenue = action.payload;
    },
    updatePendingOrders: (state, action: PayloadAction<number>) => {
      state.data.pendingOrders = action.payload;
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
  setAnalyticsData,
  updateTodayRevenue,
  updatePendingOrders,
  setLoading,
  setError,
} = analyticsSlice.actions;

export default analyticsSlice.reducer;
