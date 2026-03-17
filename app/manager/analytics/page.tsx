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
import AnalyticsChart from '@/components/manager/analytics-chart';

const ManagerAnalytics: React.FC = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products.items);
  const orders = useAppSelector((state) => state.orders.items);
  const analytics = useAppSelector((state) => state.analytics.data);

  // Initialize data
  useEffect(() => {
    dispatch(setProductsLoading(true));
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

  // Calculate daily revenue for the last 7 days
  const getLast7DaysData = () => {
    const today = new Date();
    const data = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);

      const dayOrders = orders.filter((order) => {
        const orderDate = new Date(order.createdAt);
        orderDate.setHours(0, 0, 0, 0);
        return orderDate.getTime() === date.getTime();
      });

      const dayRevenue = dayOrders.reduce((sum, order) => sum + order.totalAmount, 0);

      data.push({
        date: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
        revenue: dayRevenue,
        orders: dayOrders.length,
      });
    }

    return data;
  };

  const last7Days = getLast7DaysData();
  const averageDailyRevenue = last7Days.reduce((sum, day) => sum + day.revenue, 0) / 7;

  // Calculate order status breakdown
  const orderStatusBreakdown = {
    pending: orders.filter((o) => o.status === 'pending').length,
    processing: orders.filter((o) => o.status === 'processing').length,
    shipped: orders.filter((o) => o.status === 'shipped').length,
    delivered: orders.filter((o) => o.status === 'delivered').length,
  };

  const totalOrders = Object.values(orderStatusBreakdown).reduce((a, b) => a + b, 0);

  return (
    <ManagerLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Analytics</h1>
          <p className="text-slate-600 mt-1">Track your store performance and sales metrics</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg p-6 border border-slate-200">
            <p className="text-sm font-medium text-slate-600">Today's Revenue</p>
            <p className="text-3xl font-bold text-emerald-600 mt-3">
              ${analytics.todayRevenue.toFixed(2)}
            </p>
            <p className="text-xs text-slate-600 mt-2">
              {analytics.todayOrders} order{analytics.todayOrders !== 1 ? 's' : ''}
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 border border-slate-200">
            <p className="text-sm font-medium text-slate-600">Weekly Revenue</p>
            <p className="text-3xl font-bold text-blue-600 mt-3">
              ${analytics.weeklyRevenue.toFixed(2)}
            </p>
            <p className="text-xs text-slate-600 mt-2">
              Avg: ${averageDailyRevenue.toFixed(2)}/day
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 border border-slate-200">
            <p className="text-sm font-medium text-slate-600">Total Orders (All Time)</p>
            <p className="text-3xl font-bold text-slate-900 mt-3">{totalOrders}</p>
            <p className="text-xs text-slate-600 mt-2">
              {orderStatusBreakdown.delivered} delivered
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 border border-slate-200">
            <p className="text-sm font-medium text-slate-600">Avg Order Value</p>
            <p className="text-3xl font-bold text-slate-900 mt-3">
              ${(analytics.weeklyRevenue / (analytics.todayOrders || 1)).toFixed(2)}
            </p>
            <p className="text-xs text-slate-600 mt-2">based on weekly sales</p>
          </div>
        </div>

        {/* 7-Day Revenue Chart */}
        <div className="bg-white rounded-lg p-6 border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Revenue Trend (Last 7 Days)</h2>
          <AnalyticsChart data={last7Days} />
        </div>

        {/* Top Selling Products */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Products */}
          <div className="bg-white rounded-lg p-6 border border-slate-200">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Top Selling Products</h2>
            {analytics.topSellingProducts.length > 0 ? (
              <div className="space-y-4">
                {analytics.topSellingProducts.map((product, index) => (
                  <div key={product.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-900 text-white font-bold">
                        #{index + 1}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{product.name}</p>
                        <p className="text-sm text-slate-600">{product.sales} units sold</p>
                      </div>
                    </div>
                    <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-600 rounded-full"
                        style={{
                          width: `${(product.sales / (analytics.topSellingProducts[0]?.sales || 1)) * 100}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-600">No sales data available yet</p>
            )}
          </div>

          {/* Order Status Breakdown */}
          <div className="bg-white rounded-lg p-6 border border-slate-200">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Order Status Breakdown</h2>
            <div className="space-y-4">
              {[
                { status: 'pending', label: 'Pending', color: 'bg-yellow-500', icon: '⏳' },
                { status: 'processing', label: 'Processing', color: 'bg-blue-500', icon: '⚙️' },
                { status: 'shipped', label: 'Shipped', color: 'bg-purple-500', icon: '🚚' },
                { status: 'delivered', label: 'Delivered', color: 'bg-emerald-500', icon: '✅' },
              ].map((item) => {
                const count = orderStatusBreakdown[item.status as keyof typeof orderStatusBreakdown];
                const percentage = totalOrders > 0 ? (count / totalOrders) * 100 : 0;

                return (
                  <div key={item.status}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{item.icon}</span>
                        <p className="font-medium text-slate-900">{item.label}</p>
                      </div>
                      <p className="text-sm font-semibold text-slate-700">
                        {count} ({percentage.toFixed(1)}%)
                      </p>
                    </div>
                    <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full transition-all`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            <span className="font-semibold">📊 Limited Analytics View:</span> You can see daily and weekly
            revenue, order counts, and top-selling products. All-time revenue, profit margins, and
            export features are not available for manager role.
          </p>
        </div>
      </div>
    </ManagerLayout>
  );
};

export default ManagerAnalytics;
