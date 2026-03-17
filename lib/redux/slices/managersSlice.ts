import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Manager } from '@/lib/types';

interface ManagersState {
  managers: Manager[];
  loading: boolean;
  error: string | null;
}

const initialState: ManagersState = {
  managers: [
    {
      id: 'mgr-1',
      name: 'John Doe',
      email: 'john@streetfit.com',
      role: 'manager',
      status: 'active',
      lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'mgr-2',
      name: 'Jane Smith',
      email: 'jane@streetfit.com',
      role: 'manager',
      status: 'active',
      lastLogin: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ],
  loading: false,
  error: null,
};

const managersSlice = createSlice({
  name: 'managers',
  initialState,
  reducers: {
    addManager: (state, action: PayloadAction<Manager>) => {
      state.managers.push(action.payload);
    },
    updateManager: (state, action: PayloadAction<Manager>) => {
      const index = state.managers.findIndex((m) => m.id === action.payload.id);
      if (index !== -1) {
        state.managers[index] = action.payload;
      }
    },
    deactivateManager: (state, action: PayloadAction<string>) => {
      const manager = state.managers.find((m) => m.id === action.payload);
      if (manager) {
        manager.status = 'inactive';
      }
    },
    activateManager: (state, action: PayloadAction<string>) => {
      const manager = state.managers.find((m) => m.id === action.payload);
      if (manager) {
        manager.status = 'active';
      }
    },
    updateLastLogin: (state, action: PayloadAction<string>) => {
      const manager = state.managers.find((m) => m.id === action.payload);
      if (manager) {
        manager.lastLogin = new Date().toISOString();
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
  addManager,
  updateManager,
  deactivateManager,
  activateManager,
  updateLastLogin,
  setLoading,
  setError,
} = managersSlice.actions;

export default managersSlice.reducer;
