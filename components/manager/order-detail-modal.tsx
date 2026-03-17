'use client';

import React, { useState } from 'react';
import { useAppDispatch } from '@/lib/redux/hooks';
import { updateOrderStatus } from '@/lib/redux/slices/ordersSlice';
import { Order } from '@/lib/types';

interface OrderDetailModalProps {
  order: Order;
  onClose: () => void;
}

const ORDER_STATUS_FLOW: readonly Order['status'][] = [
  'pending',
  'processing',
  'shipped',
  'delivered',
];

const OrderDetailModal: React.FC<OrderDetailModalProps> = ({ order, onClose }) => {
  const dispatch = useAppDispatch();
  const [selectedStatus, setSelectedStatus] = useState(order.status);

  const handleStatusUpdate = () => {
    if (selectedStatus !== order.status) {
      dispatch(updateOrderStatus({ orderId: order.id, status: selectedStatus }));
      onClose();
    }
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return '⏳';
      case 'processing':
        return '⚙️';
      case 'shipped':
        return '🚚';
      case 'delivered':
        return '✅';
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'processing':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'shipped':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'delivered':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-slate-900">Order Details</h2>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-700 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Order Header */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-slate-600 font-medium">Order ID</p>
              <p className="text-xl font-bold text-slate-900 mt-1">{order.id}</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 font-medium">Order Date</p>
              <p className="text-xl font-bold text-slate-900 mt-1">
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Customer Info */}
          <div className="bg-slate-50 rounded-lg p-4">
            <h3 className="font-semibold text-slate-900 mb-3">Customer Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-slate-600">Name</p>
                <p className="font-medium text-slate-900">{order.customer.name}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600">Email</p>
                <p className="font-medium text-slate-900">{order.customer.email}</p>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div>
            <h3 className="font-semibold text-slate-900 mb-4">Order Items</h3>
            <div className="space-y-2">
              {order.items.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center p-3 bg-slate-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-slate-900">{item.product.name}</p>
                    <p className="text-sm text-slate-600">Quantity: {item.quantity}</p>
                  </div>
                  <p className="font-semibold text-slate-900">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="border-t border-slate-200 pt-4">
            <div className="flex justify-between items-center mb-3">
              <p className="text-slate-700 font-medium">Subtotal</p>
              <p className="text-slate-900 font-semibold">
                ${order.items
                  .reduce((sum, item) => sum + item.product.price * item.quantity, 0)
                  .toFixed(2)}
              </p>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-slate-200">
              <p className="text-lg font-bold text-slate-900">Total Amount</p>
              <p className="text-2xl font-bold text-emerald-600">${order.totalAmount.toFixed(2)}</p>
            </div>
          </div>

          {/* Payment Status */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-emerald-900">Payment Status</p>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium">
                ✓ {order.paymentStatus && order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)}
              </span>
            </div>
          </div>

          {/* Order Status */}
          <div>
            <h3 className="font-semibold text-slate-900 mb-4">Update Order Status</h3>

            {/* Status Flow Visualization */}
            <div className="mb-6">
              <div className="flex gap-2 mb-4">
                {ORDER_STATUS_FLOW.map((status, index) => (
                  <div key={status} className="flex items-center flex-1">
                    <button
                      onClick={() => setSelectedStatus(status)}
                      className={`flex-1 py-3 rounded-lg font-medium transition-all cursor-pointer flex items-center justify-center gap-2 border-2 ${
                        selectedStatus === status
                          ? getStatusColor(status) + ' border-current'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{getStatusIcon(status)}</span>
                      <span className="hidden sm:inline">
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </span>
                    </button>
                    {index < ORDER_STATUS_FLOW.length - 1 && (
                      <div className="w-2 h-1 bg-slate-300 mx-1" />
                    )}
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-600">
                Current Status: <span className="font-semibold">{order.status.toUpperCase()}</span>
              </p>
            </div>

            {/* Status Description */}
            <div className={`p-4 rounded-lg ${getStatusColor(selectedStatus)}`}>
              <p className="text-sm font-medium">
                {selectedStatus === 'pending' &&
                  'Order is waiting to be processed. Confirm items in stock before moving to processing.'}
                {selectedStatus === 'processing' &&
                  'Order is being prepared. Pick and pack items from warehouse.'}
                {selectedStatus === 'shipped' &&
                  'Order has been shipped to customer. Provide tracking information if available.'}
                {selectedStatus === 'delivered' &&
                  'Order has been successfully delivered to customer.'}
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-6 border-t border-slate-200">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-colors"
            >
              Close
            </button>
            <button
              onClick={handleStatusUpdate}
              disabled={selectedStatus === order.status}
              className="flex-1 px-4 py-2 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Update Status
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailModal;
