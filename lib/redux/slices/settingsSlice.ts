import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SystemSettings, Category } from '@/lib/types';

interface SettingsState {
  settings: SystemSettings;
  loading: boolean;
  error: string | null;
}

const initialState: SettingsState = {
  settings: {
    storeName: 'StreetFit',
    logo: undefined,
    taxRate: 0.08,
    currency: 'USD',
    maintenanceMode: false,
    categories: ['hoodies', 'tees', 'pants', 'jackets', 'sneakers', 'accessories'],
  },
  loading: false,
  error: null,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    updateSettings: (state, action: PayloadAction<Partial<SystemSettings>>) => {
      state.settings = { ...state.settings, ...action.payload };
    },
    updateStoreName: (state, action: PayloadAction<string>) => {
      state.settings.storeName = action.payload;
    },
    updateTaxRate: (state, action: PayloadAction<number>) => {
      state.settings.taxRate = action.payload;
    },
    toggleMaintenanceMode: (state) => {
      state.settings.maintenanceMode = !state.settings.maintenanceMode;
    },
    addCategory: (state, action: PayloadAction<Category>) => {
      if (!state.settings.categories.includes(action.payload)) {
        state.settings.categories.push(action.payload);
      }
    },
    removeCategory: (state, action: PayloadAction<Category>) => {
      state.settings.categories = state.settings.categories.filter(
        (cat) => cat !== action.payload
      );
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
  updateSettings,
  updateStoreName,
  updateTaxRate,
  toggleMaintenanceMode,
  addCategory,
  removeCategory,
  setLoading,
  setError,
} = settingsSlice.actions;

export default settingsSlice.reducer;
