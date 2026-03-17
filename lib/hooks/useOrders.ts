'use client';

import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@/lib/redux/hooks';
import {
  addOrder as addOrderAction,
  updateOrderStatus as updateOrderStatusAction,
  hydrateOrders,
} from '@/lib/redux/slices/customerOrdersSlice';
import { Order } from '@/lib/types';

const ORDERS_STORAGE_KEY = 'streetfit-orders';

export function useOrders() {
  const dispatch = useAppDispatch();
  const { orders, isHydrated } = useAppSelector((state) => state.customerOrders);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        dispatch(hydrateOrders(parsed));
      } else {
        dispatch(hydrateOrders([]));
      }
    } catch {
      dispatch(hydrateOrders([]));
    }
  }, [dispatch]);

  // Persist to localStorage
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    }
  }, [orders, isHydrated]);

  const addOrder = (order: Order) => {
    dispatch(addOrderAction(order));
  };

  const getOrder = (orderId: string) => {
    return orders.find((order) => order.id === orderId);
  };

  const updateOrderStatus = (
    orderId: string,
    status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'failed',
    failureReason?: string
  ) => {
    dispatch(updateOrderStatusAction({ orderId, status, failureReason }));
  };

  return {
    orders,
    addOrder,
    getOrder,
    updateOrderStatus,
    isHydrated,
  };
}
