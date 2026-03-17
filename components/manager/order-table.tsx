'use client';

import React from 'react';
import { Order } from '@/lib/types';

interface OrderTableProps {
  orders: Order[];
  onSelectOrder: (order: Order) => void;
}

const getStatusColor = (
  status: Order['status']
): {
  bg: string;
  text: string;
  icon: string;
} => {
  switch (status) {
    case 'pending':
      return { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: '⏳' };
    case 'processing':
      return { bg: 'bg-blue-100', text: 'text-blue-800', icon: '⚙️' };
    case 'shipped':
      return { bg: 'bg-purple-100', text: 'text-purple-800', icon: '🚚' };
    case 'delivered':
      return { bg: 'bg-emerald-100', text: 'text-emerald-800', icon: '✅' };
    default:
      return { bg: 'bg-gray-100', text: 'text-gray-800', icon: '❔' };
  }
};

const OrderTable: React.FC<OrderTableProps> = ({ orders, onSelectOrder }) => {
  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-lg p-12 border border-slate-200 text-center">
        <p className="text-slate-600 text-lg">No orders found</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="text-left py-4 px-6 font-semibold text-slate-700">Order ID</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-700">Customer</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-700">Items</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-700">Total</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-700">Status</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-700">Date</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              const statusColor = getStatusColor(order.status);
              return (
                <tr key={order.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-4 px-6">
                    <p className="font-semibold text-slate-900">{order.id}</p>
                  </td>
                  <td className="py-4 px-6">
                    <div>
                      <p className="font-medium text-slate-900">{order.customer.name}</p>
                      <p className="text-sm text-slate-600">{order.customer.email}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-block px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
                      {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                    </span>
                  </td>
                  <td className="py-4 px-6 font-semibold text-slate-900">
                    ${order.totalAmount.toFixed(2)}
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${statusColor.bg} ${statusColor.text}`}>
                      {statusColor.icon} {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-slate-700">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-4 px-6">
                    <button
                      onClick={() => onSelectOrder(order)}
                      className="px-3 py-1 bg-slate-900 text-white rounded hover:bg-slate-800 text-sm font-medium transition-colors"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderTable;
