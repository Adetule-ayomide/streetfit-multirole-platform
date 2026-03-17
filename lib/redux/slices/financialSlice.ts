import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FinancialSummary, RevenueData } from '@/lib/types';

interface FinancialState {
  summary: FinancialSummary;
  loading: boolean;
  error: string | null;
}

const initialState: FinancialState = {
  summary: {
    totalRevenue: 0,
    todayRevenue: 0,
    monthRevenue: 0,
    averageOrderValue: 0,
    monthlyRevenue: [],
    weeklyRevenue: [],
    topProducts: [],
    revenueByCategory: [],
  },
  loading: false,
  error: null,
};

const financialSlice = createSlice({
  name: 'financial',
  initialState,
  reducers: {
    setFinancialSummary: (state, action: PayloadAction<FinancialSummary>) => {
      state.summary = action.payload;
    },
    updateTotalRevenue: (state, action: PayloadAction<number>) => {
      state.summary.totalRevenue = action.payload;
    },
    updateTodayRevenue: (state, action: PayloadAction<number>) => {
      state.summary.todayRevenue = action.payload;
    },
    updateMonthRevenue: (state, action: PayloadAction<number>) => {
      state.summary.monthRevenue = action.payload;
    },
    updateAverageOrderValue: (state, action: PayloadAction<number>) => {
      state.summary.averageOrderValue = action.payload;
    },
    updateMonthlyRevenue: (state, action: PayloadAction<RevenueData[]>) => {
      state.summary.monthlyRevenue = action.payload;
    },
    updateWeeklyRevenue: (state, action: PayloadAction<RevenueData[]>) => {
      state.summary.weeklyRevenue = action.payload;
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
  setFinancialSummary,
  updateTotalRevenue,
  updateTodayRevenue,
  updateMonthRevenue,
  updateAverageOrderValue,
  updateMonthlyRevenue,
  updateWeeklyRevenue,
  setLoading,
  setError,
} = financialSlice.actions;

export default financialSlice.reducer;
