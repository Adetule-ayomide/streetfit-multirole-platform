'use client';

import React, { useEffect } from 'react';
import { ManagerLayout } from '@/components/manager-layout';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import {
  setProducts,
  setLoading as setProductsLoading,
} from '@/lib/redux/slices/productsSlice';
import {
  setOrders,
  setLoading as setOrdersLoading,
} from '@/lib/redux/slices/ordersSlice';
import {
  setAnalyticsData,
  setLoading as setAnalyticsLoading,
} from '@/lib/redux/slices/analyticsSlice';
import { MOCK_PRODUCTS, MOCK_ORDERS, calculateAnalytics } from '@/lib/mock-data';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: string;
  bgColor: string;
  textColor: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon, bgColor, textColor }) => (
  <div className={`${bgColor} rounded-lg p-6 text-white`}>
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-blue-100">{label}</p>
        <p className={`text-3xl font-bold mt-2 ${textColor}`}>{value}</p>
      </div>
      <span className="text-4xl">{icon}</span>
    </div>
  </div>
);

const ManagerDashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products.items);
  const orders = useAppSelector((state) => state.orders.items);
  const analytics = useAppSelector((state) => state.analytics.data);

  // Initialize mock data
  useEffect(() => {
    dispatch(setProductsLoading(true));
    // Simulate API call
    setTimeout(() => {
      dispatch(setProducts(MOCK_PRODUCTS));
      dispatch(setProductsLoading(false));
    }, 300);

    dispatch(setOrdersLoading(true));
    setTimeout(() => {
      dispatch(setOrders(MOCK_ORDERS));
      dispatch(setOrdersLoading(false));
    }, 300);
  }, [dispatch]);

  // Calculate and update analytics
  useEffect(() => {
    if (products.length > 0 && orders.length > 0) {
      dispatch(setAnalyticsLoading(true));
      setTimeout(() => {
        const data = calculateAnalytics(products, orders);
        dispatch(setAnalyticsData(data));
        dispatch(setAnalyticsLoading(false));
      }, 200);
    }
  }, [products, orders, dispatch]);

  const recentOrders = orders.slice(0, 5);

  return (
    <ManagerLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-600 mt-1">Welcome to your store management dashboard</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            label="Today's Revenue"
            value={`$${analytics.todayRevenue.toFixed(2)}`}
            icon="💰"
            bgColor="bg-emerald-600"
            textColor="text-emerald-50"
          />
          <StatCard
            label="Pending Orders"
            value={analytics.pendingOrders}
            icon="⏳"
            bgColor="bg-amber-600"
            textColor="text-amber-50"
          />
          <StatCard
            label="Total Products"
            value={analytics.totalProducts}
            icon="📦"
            bgColor="bg-blue-600"
            textColor="text-blue-50"
          />
          <StatCard
            label="Low Stock Items"
            value={analytics.lowStockItems}
            icon="⚠️"
            bgColor={analytics.lowStockItems > 0 ? 'bg-red-600' : 'bg-slate-600'}
            textColor={analytics.lowStockItems > 0 ? 'text-red-50' : 'text-slate-50'}
          />
        </div>

        {/* Additional Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Weekly Revenue */}
          <div className="bg-white rounded-lg p-6 border border-slate-200">
            <h3 className="font-semibold text-slate-900 mb-4">Weekly Revenue</h3>
            <p className="text-3xl font-bold text-slate-900">${analytics.weeklyRevenue.toFixed(2)}</p>
            <p className="text-sm text-slate-600 mt-2">Last 7 days</p>
          </div>

          {/* Orders Today */}
          <div className="bg-white rounded-lg p-6 border border-slate-200">
            <h3 className="font-semibold text-slate-900 mb-4">Orders Today</h3>
            <p className="text-3xl font-bold text-slate-900">{analytics.todayOrders}</p>
            <p className="text-sm text-slate-600 mt-2">Total orders placed</p>
          </div>
        </div>

        {/* Top Selling Products */}
        <div className="bg-white rounded-lg p-6 border border-slate-200">
          <h3 className="font-semibold text-slate-900 mb-6">Top Selling Products (Weekly)</h3>
          {analytics.topSellingProducts.length > 0 ? (
            <div className="space-y-3">
              {analytics.topSellingProducts.map((product, index) => (
                <div key={product.id} className="flex items-center justify-between pb-3 border-b border-slate-100 last:border-b-0">
                  <div className="flex items-center gap-4">
                    <span className="text-lg font-bold text-slate-400">#{index + 1}</span>
                    <span className="font-medium text-slate-900">{product.name}</span>
                  </div>
                  <span className="font-semibold text-emerald-600">{product.sales} units</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-600">No sales data available</p>
          )}
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-lg p-6 border border-slate-200">
          <h3 className="font-semibold text-slate-900 mb-6">Recent Orders</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">Order ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">Customer</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">Amount</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-4 text-slate-900 font-medium">{order.id}</td>
                    <td className="py-3 px-4 text-slate-700">{order.customer.name}</td>
                    <td className="py-3 px-4 text-slate-900 font-semibold">${order.totalAmount.toFixed(2)}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                          order.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : order.status === 'processing'
                              ? 'bg-blue-100 text-blue-800'
                              : order.status === 'shipped'
                                ? 'bg-purple-100 text-purple-800'
                                : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-600 text-sm">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ManagerLayout>
  );
};

export default ManagerDashboard;
