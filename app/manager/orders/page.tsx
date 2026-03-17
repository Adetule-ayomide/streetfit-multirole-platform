'use client';

import React, { useEffect, useState } from 'react';
import { ManagerLayout } from '@/components/manager-layout';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { setOrders, setLoading as setOrdersLoading } from '@/lib/redux/slices/ordersSlice';
import { MOCK_ORDERS } from '@/lib/mock-data';
import { Order } from '@/lib/types';
import OrderTable from '@/components/manager/order-table';
import OrderDetailModal from '@/components/manager/order-detail-modal';

type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered';

const ManagerOrders: React.FC = () => {
  const dispatch = useAppDispatch();
  const orders = useAppSelector((state) => state.orders.items);
  const [filter, setFilter] = useState<'all' | OrderStatus>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Initialize orders
  useEffect(() => {
    dispatch(setOrdersLoading(true));
    setTimeout(() => {
      dispatch(setOrders(MOCK_ORDERS));
      dispatch(setOrdersLoading(false));
    }, 300);
  }, [dispatch]);

  const filteredOrders = orders.filter((order : Order) => {
    if (filter === 'all') return true;
    return order.status === filter;
  });

  const statusCounts = {
    all: orders.length,
    pending: orders.filter((o) => o.status === 'pending').length,
    processing: orders.filter((o) => o.status === 'processing').length,
    shipped: orders.filter((o) => o.status === 'shipped').length,
    delivered: orders.filter((o) => o.status === 'delivered').length,
  };

  const statusStats = [
    {
      label: 'All Orders',
      value: statusCounts.all,
      filter: 'all' as const,
      icon: '📦',
      bgColor: 'bg-slate-100',
      textColor: 'text-slate-700',
    },
    {
      label: 'Pending',
      value: statusCounts.pending,
      filter: 'pending' as const,
      icon: '⏳',
      bgColor: 'bg-yellow-100',
      textColor: 'text-yellow-700',
    },
    {
      label: 'Processing',
      value: statusCounts.processing,
      filter: 'processing' as const,
      icon: '⚙️',
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-700',
    },
    {
      label: 'Shipped',
      value: statusCounts.shipped,
      filter: 'shipped' as const,
      icon: '🚚',
      bgColor: 'bg-purple-100',
      textColor: 'text-purple-700',
    },
    {
      label: 'Delivered',
      value: statusCounts.delivered,
      filter: 'delivered' as const,
      icon: '✅',
      bgColor: 'bg-emerald-100',
      textColor: 'text-emerald-700',
    },
  ];

  return (
    <ManagerLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Orders</h1>
          <p className="text-slate-600 mt-1">Manage orders and update statuses in real-time</p>
        </div>

        {/* Status Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {statusStats.map((stat) => (
            <button
              key={stat.filter}
              onClick={() => setFilter(stat.filter)}
              className={`p-4 rounded-lg transition-all cursor-pointer ${
                filter === stat.filter
                  ? 'ring-2 ring-slate-900 shadow-md'
                  : 'hover:shadow-md'
              } ${stat.bgColor}`}
            >
              <p className="text-2xl mb-2">{stat.icon}</p>
              <p className={`text-sm font-medium ${stat.textColor}`}>{stat.label}</p>
              <p className={`text-2xl font-bold mt-1 ${stat.textColor}`}>{stat.value}</p>
            </button>
          ))}
        </div>

        {/* Orders Table */}
        <OrderTable orders={filteredOrders} onSelectOrder={setSelectedOrder} />
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <OrderDetailModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
      )}
    </ManagerLayout>
  );
};

export default ManagerOrders;
