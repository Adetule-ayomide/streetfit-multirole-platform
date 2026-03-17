'use client';

import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { setOrders, setLoading } from '@/lib/redux/slices/ordersSlice';
import { MOCK_ORDERS } from '@/lib/mock-data';
import OrderTable from '@/components/manager/order-table';

export default function AdminOrdersPage() {
  const dispatch = useAppDispatch();
  const orders = useAppSelector((state) => state.orders.items);
  const [selectedOrder, setSelectedOrder] = React.useState<any>(null);

  useEffect(() => {
    dispatch(setLoading(true));
    setTimeout(() => {
      dispatch(setOrders(MOCK_ORDERS));
      dispatch(setLoading(false));
    }, 300);
  }, [dispatch]);

  const handleSelectOrder = (order: any) => {
    setSelectedOrder(order);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Orders Management</h1>
        <p className="text-slate-600 mt-1">
          View and manage all customer orders with full admin control
        </p>
      </div>

      <OrderTable orders={orders} onSelectOrder={handleSelectOrder} />
    </div>
  );
}
