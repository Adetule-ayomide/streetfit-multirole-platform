'use client';

import React, { useEffect, useMemo } from 'react';
import { useAppSelector } from '@/lib/redux/hooks';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const products = useAppSelector((state) => state.products.items);
  const orders = useAppSelector((state) => state.orders.items);
  const activityLogs = useAppSelector((state) => state.activityLogs.logs);

  // Calculate metrics
  const metrics = useMemo(() => {
    // Total Revenue (All Time)
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);

    // Today's Revenue
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayRevenue = orders
      .filter((order) => {
        const orderDate = new Date(order.createdAt);
        orderDate.setHours(0, 0, 0, 0);
        return orderDate.getTime() === today.getTime();
      })
      .reduce((sum, order) => sum + order.totalAmount, 0);

    // This Month's Revenue
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const monthRevenue = orders
      .filter((order) => {
        const orderDate = new Date(order.createdAt);
        return (
          orderDate.getMonth() === currentMonth &&
          orderDate.getFullYear() === currentYear
        );
      })
      .reduce((sum, order) => sum + order.totalAmount, 0);

    // Total Customers (unique email addresses)
    const uniqueCustomers = new Set(orders.map((order) => order.customer.email));
    const totalCustomers = uniqueCustomers.size;

    // Pending Orders
    const pendingOrders = orders.filter((order) => order.status === 'pending').length;

    // Low Stock Items (stock < 20)
    const lowStockItems = products.filter((product) => (product.stock ?? 0) < 20).length;

    // Top Selling Products
    const productSales = orders.reduce((acc, order) => {
      order.items.forEach((item) => {
        const productId = item.product.id;
        if (!acc[productId]) {
          acc[productId] = {
            id: productId,
            name: item.product.name,
            quantity: 0,
            revenue: 0,
          };
        }
        acc[productId].quantity += item.quantity;
        acc[productId].revenue += item.product.price * item.quantity;
      });
      return acc;
    }, {} as Record<string, { id: string; name: string; quantity: number; revenue: number }>);

    const topProducts = Object.values(productSales)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);

    // Average Order Value
    const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0;

    // Order Status Distribution
    const statusDistribution = orders.reduce((acc, order) => {
      acc[order.status] = (acc[order.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Monthly Revenue (last 12 months)
    const monthlyRevenue = Array.from({ length: 12 }, (_, i) => {
      const date = new Date();
      date.setMonth(date.getMonth() - (11 - i));
      const month = date.getMonth();
      const year = date.getFullYear();

      const revenue = orders
        .filter((order) => {
          const orderDate = new Date(order.createdAt);
          return orderDate.getMonth() === month && orderDate.getFullYear() === year;
        })
        .reduce((sum, order) => sum + order.totalAmount, 0);

      return {
        month: date.toLocaleString('default', { month: 'short' }),
        revenue,
      };
    });

    return {
      totalRevenue,
      todayRevenue,
      monthRevenue,
      totalOrders: orders.length,
      totalCustomers,
      totalProducts: products.length,
      pendingOrders,
      lowStockItems,
      topProducts,
      avgOrderValue,
      statusDistribution,
      monthlyRevenue,
    };
  }, [products, orders]);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Executive Dashboard</h1>
        <p className="text-slate-600 mt-1">
          Complete overview of your StreetFit business performance
        </p>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Revenue */}
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Total Revenue</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                ${metrics.totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="text-3xl">💰</div>
          </div>
          <p className="text-xs text-slate-500 mt-2">All time</p>
        </div>

        {/* Today's Revenue */}
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Revenue (Today)</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                ${metrics.todayRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="text-3xl">📅</div>
          </div>
          <p className="text-xs text-slate-500 mt-2">Last 24 hours</p>
        </div>

        {/* This Month's Revenue */}
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Revenue (This Month)</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                ${metrics.monthRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="text-3xl">📊</div>
          </div>
          <p className="text-xs text-slate-500 mt-2">Current month</p>
        </div>

        {/* Average Order Value */}
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Avg Order Value</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                ${metrics.avgOrderValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="text-3xl">🎯</div>
          </div>
          <p className="text-xs text-slate-500 mt-2">Per transaction</p>
        </div>

        {/* Total Orders */}
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-indigo-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Total Orders</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {metrics.totalOrders.toLocaleString()}
              </p>
            </div>
            <div className="text-3xl">🧾</div>
          </div>
          <p className="text-xs text-slate-500 mt-2">All time</p>
        </div>

        {/* Total Customers */}
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-pink-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Total Customers</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {metrics.totalCustomers.toLocaleString()}
              </p>
            </div>
            <div className="text-3xl">👥</div>
          </div>
          <p className="text-xs text-slate-500 mt-2">Unique buyers</p>
        </div>

        {/* Pending Orders */}
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Pending Orders</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {metrics.pendingOrders}
              </p>
            </div>
            <div className="text-3xl">⏳</div>
          </div>
          <Link href="/admin/orders" className="text-xs text-orange-600 hover:underline mt-2 inline-block">
            View all →
          </Link>
        </div>

        {/* Low Stock Items */}
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Low Stock Items</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {metrics.lowStockItems}
              </p>
            </div>
            <div className="text-3xl">⚠️</div>
          </div>
          <Link href="/admin/inventory" className="text-xs text-red-600 hover:underline mt-2 inline-block">
            View inventory →
          </Link>
        </div>
      </div>

      {/* Charts and Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Monthly Revenue Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            Monthly Revenue (Last 12 Months)
          </h2>
          <div className="space-y-2">
            {metrics.monthlyRevenue.map((data, index) => {
              const maxRevenue = Math.max(...metrics.monthlyRevenue.map((m) => m.revenue));
              const width = maxRevenue > 0 ? (data.revenue / maxRevenue) * 100 : 0;

              return (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-12 text-xs text-slate-600 font-medium">{data.month}</div>
                  <div className="flex-1 bg-slate-100 rounded-full h-6 overflow-hidden">
                    <div
                      className="bg-linear-to-r from-blue-500 to-purple-500 h-full rounded-full flex items-center justify-end px-2"
                      style={{ width: `${width}%` }}
                    >
                      {data.revenue > 0 && (
                        <span className="text-xs font-semibold text-white">
                          ${data.revenue.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order Status Distribution */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Order Status Distribution</h2>
          <div className="space-y-4">
            {Object.entries(metrics.statusDistribution).map(([status, count]) => {
              const percentage = (count / metrics.totalOrders) * 100;
              const colors: Record<string, string> = {
                pending: 'bg-yellow-500',
                processing: 'bg-blue-500',
                shipped: 'bg-purple-500',
                delivered: 'bg-green-500',
                failed: 'bg-red-500',
              };

              return (
                <div key={status}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-slate-700 capitalize">
                      {status}
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      {count} ({percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                    <div
                      className={`${colors[status] || 'bg-slate-500'} h-full rounded-full`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top Selling Products */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Top Selling Products</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Rank
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Product Name
                </th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">
                  Units Sold
                </th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">
                  Revenue
                </th>
              </tr>
            </thead>
            <tbody>
              {metrics.topProducts.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-8 text-slate-500">
                    No sales data available
                  </td>
                </tr>
              ) : (
                metrics.topProducts.map((product, index) => (
                  <tr key={product.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-white text-sm font-bold">
                        {index + 1}
                      </div>
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-900">{product.name}</td>
                    <td className="py-3 px-4 text-right text-slate-700">
                      {product.quantity.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right font-semibold text-green-600">
                      ${product.revenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900">Recent Activity</h2>
          <Link
            href="/admin/activity-logs"
            className="text-sm text-blue-600 hover:underline font-medium"
          >
            View all logs →
          </Link>
        </div>
        <div className="space-y-3">
          {activityLogs.slice(0, 10).map((log) => (
            <div
              key={log.id}
              className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <div className="mt-0.5">
                {log.role === 'admin' ? '👑' : '👤'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-900">{log.description}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-slate-500">{log.performedBy}</span>
                  <span className="text-xs text-slate-400">•</span>
                  <span className="text-xs text-slate-500">
                    {new Date(log.timestamp).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {activityLogs.length === 0 && (
            <p className="text-center py-8 text-slate-500">No recent activity</p>
          )}
        </div>
      </div>
    </div>
  );
}
