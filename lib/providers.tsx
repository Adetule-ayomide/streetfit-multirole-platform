'use client';

import React from 'react';
import { Provider } from 'react-redux';
import { AuthProvider } from './auth-context';
import { store } from './redux/store';

export const Providers: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <Provider store={store}>
      <AuthProvider>{children}</AuthProvider>
    </Provider>
  );
};
