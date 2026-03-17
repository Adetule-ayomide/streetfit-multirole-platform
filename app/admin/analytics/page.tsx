'use client';

import React, { useMemo, useState } from 'react';
import { useAppSelector } from '@/lib/redux/hooks';

export default function AdminAnalyticsPage() {
  const orders = useAppSelector((state) => state.orders.items);
  const products = useAppSelector((state) => state.products.items);
  const [dateRange, setDateRange] = useState<'7days' | '30days' | '12months'>('30days');

  const analytics = useMemo(() => {
    const now = new Date();
    
    // Total Revenue
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);

    // Revenue by time range
    const getDateFilter = (range: string) => {
      const cutoffDate = new Date();
      if (range === '7days') cutoffDate.setDate(cutoffDate.getDate() - 7);
      else if (range === '30days') cutoffDate.setDate(cutoffDate.getDate() - 30);
      else cutoffDate.setMonth(cutoffDate.getMonth() - 12);
      return cutoffDate;
    };

    const cutoffDate = getDateFilter(dateRange);
    const filteredOrders = orders.filter(
      (order) => new Date(order.createdAt) >= cutoffDate
    );
    const periodRevenue = filteredOrders.reduce((sum, order) => sum + order.totalAmount, 0);

    // Average Order Value
    const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0;

    // Revenue by Category
    const revenueByCategory = orders.reduce((acc, order) => {
      order.items.forEach((item) => {
        const category = item.product.category;
        if (!acc[category]) {
          acc[category] = 0;
        }
        acc[category] += item.product.price * item.quantity;
      });
      return acc;
    }, {} as Record<string, number>);

    const categoryData = Object.entries(revenueByCategory)
      .map(([category, revenue]) => ({
        category,
        revenue,
        percentage: (revenue / totalRevenue) * 100,
      }))
      .sort((a, b) => b.revenue - a.revenue);

    // Top Products by Revenue
    const productRevenue = orders.reduce((acc, order) => {
      order.items.forEach((item) => {
        const productId = item.product.id;
        if (!acc[productId]) {
          acc[productId] = {
            id: productId,
            name: item.product.name,
            revenue: 0,
            unitsSold: 0,
          };
        }
        acc[productId].revenue += item.product.price * item.quantity;
        acc[productId].unitsSold += item.quantity;
      });
      return acc;
    }, {} as Record<string, { id: string; name: string; revenue: number; unitsSold: number }>);

    const topProducts = Object.values(productRevenue)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 10);

    // Daily Revenue (Last 30 days)
    const dailyRevenue = Array.from({ length: 30 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (29 - i));
      date.setHours(0, 0, 0, 0);
      
      const nextDate = new Date(date);
      nextDate.setDate(nextDate.getDate() + 1);

      const revenue = orders
        .filter((order) => {
          const orderDate = new Date(order.createdAt);
          return orderDate >= date && orderDate < nextDate;
        })
        .reduce((sum, order) => sum + order.totalAmount, 0);

      return {
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        revenue,
      };
    });

    // Customer Analytics
    const uniqueCustomers = new Set(orders.map((order) => order.customer.email));
    const totalCustomers = uniqueCustomers.size;

    // Returning vs New Customers (simplified)
    const customerOrders = orders.reduce((acc, order) => {
      const email = order.customer.email;
      acc[email] = (acc[email] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const returningCustomers = Object.values(customerOrders).filter((count) => count > 1).length;
    const newCustomers = totalCustomers - returningCustomers;

    return {
      totalRevenue,
      periodRevenue,
      avgOrderValue,
      categoryData,
      topProducts,
      dailyRevenue,
      totalCustomers,
      returningCustomers,
      newCustomers,
      totalOrders: orders.length,
    };
  }, [orders, dateRange]);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Financial Analytics</h1>
        <p className="text-slate-600 mt-1">
          Deep insights into revenue, sales performance, and customer behavior
        </p>
      </div>

      {/* Date Range Filter */}
      <div className="mb-6">
        <div className="inline-flex rounded-lg bg-slate-100 p-1">
          {(['7days', '30days', '12months'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setDateRange(range)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                dateRange === range
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {range === '7days' && 'Last 7 Days'}
              {range === '30days' && 'Last 30 Days'}
              {range === '12months' && 'Last 12 Months'}
            </button>
          ))}
        </div>
      </div>

      {/* Key Financial Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-linear-to-br from-green-500 to-green-600 text-white rounded-lg shadow-lg p-6">
          <p className="text-sm font-medium opacity-90">Total Revenue</p>
          <p className="text-3xl font-bold mt-2">
            ${analytics.totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs opacity-75 mt-2">All time</p>
        </div>

        <div className="bg-linear-to-br from-blue-500 to-blue-600 text-white rounded-lg shadow-lg p-6">
          <p className="text-sm font-medium opacity-90">Period Revenue</p>
          <p className="text-3xl font-bold mt-2">
            ${analytics.periodRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs opacity-75 mt-2">Selected period</p>
        </div>

        <div className="bg-linear-to-br from-purple-500 to-purple-600 text-white rounded-lg shadow-lg p-6">
          <p className="text-sm font-medium opacity-90">Avg Order Value</p>
          <p className="text-3xl font-bold mt-2">
            ${analytics.avgOrderValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs opacity-75 mt-2">Per transaction</p>
        </div>

        <div className="bg-linear-to-br from-orange-500 to-orange-600 text-white rounded-lg shadow-lg p-6">
          <p className="text-sm font-medium opacity-90">Total Orders</p>
          <p className="text-3xl font-bold mt-2">{analytics.totalOrders}</p>
          <p className="text-xs opacity-75 mt-2">All time</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Daily Revenue Trend */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            Daily Revenue Trend (Last 30 Days)
          </h2>
          <div className="space-y-1">
            {analytics.dailyRevenue.map((data, index) => {
              const maxRevenue = Math.max(...analytics.dailyRevenue.map((d) => d.revenue));
              const width = maxRevenue > 0 ? (data.revenue / maxRevenue) * 100 : 0;

              return (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-16 text-xs text-slate-600">{data.date}</div>
                  <div className="flex-1 bg-slate-100 rounded h-5 overflow-hidden">
                    <div
                      className="bg-linear-to-r from-green-400 to-green-600 h-full rounded flex items-center justify-end px-2"
                      style={{ width: `${width}%` }}
                    >
                      {data.revenue > 0 && (
                        <span className="text-xs font-semibold text-white">
                          ${data.revenue.toFixed(0)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Revenue by Category */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Revenue by Category</h2>
          <div className="space-y-4">
            {analytics.categoryData.map((cat) => {
              const colors = [
                'bg-blue-500',
                'bg-purple-500',
                'bg-pink-500',
                'bg-green-500',
                'bg-orange-500',
                'bg-red-500',
              ];
              const colorIndex =
                analytics.categoryData.findIndex((c) => c.category === cat.category) %
                colors.length;

              return (
                <div key={cat.category}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700 capitalize">
                      {cat.category}
                    </span>
                    <div className="text-right">
                      <span className="text-sm font-bold text-slate-900">
                        ${cat.revenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                      <span className="text-xs text-slate-500 ml-2">
                        ({cat.percentage.toFixed(1)}%)
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                    <div
                      className={`${colors[colorIndex]} h-full rounded-full`}
                      style={{ width: `${cat.percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top Products by Revenue */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-lg font-bold text-slate-900 mb-4">
          Top 10 Products by Revenue
        </h2>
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
                <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">
                  Avg Price
                </th>
              </tr>
            </thead>
            <tbody>
              {analytics.topProducts.map((product, index) => (
                <tr key={product.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-3 px-4">
                    <div
                      className={`flex items-center justify-center w-8 h-8 rounded-full text-white text-sm font-bold ${
                        index === 0
                          ? 'bg-yellow-500'
                          : index === 1
                          ? 'bg-slate-400'
                          : index === 2
                          ? 'bg-orange-600'
                          : 'bg-slate-300'
                      }`}
                    >
                      {index + 1}
                    </div>
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-900">{product.name}</td>
                  <td className="py-3 px-4 text-right text-slate-700">
                    {product.unitsSold.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-green-600">
                    ${product.revenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-3 px-4 text-right text-slate-700">
                    ${(product.revenue / product.unitsSold).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">Total Customers</h3>
            <span className="text-3xl">👥</span>
          </div>
          <p className="text-3xl font-bold text-slate-900">{analytics.totalCustomers}</p>
          <p className="text-sm text-slate-600 mt-2">Unique email addresses</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">Returning Customers</h3>
            <span className="text-3xl">🔄</span>
          </div>
          <p className="text-3xl font-bold text-green-600">{analytics.returningCustomers}</p>
          <p className="text-sm text-slate-600 mt-2">
            {((analytics.returningCustomers / analytics.totalCustomers) * 100).toFixed(1)}% of
            total
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">New Customers</h3>
            <span className="text-3xl">✨</span>
          </div>
          <p className="text-3xl font-bold text-blue-600">{analytics.newCustomers}</p>
          <p className="text-sm text-slate-600 mt-2">
            {((analytics.newCustomers / analytics.totalCustomers) * 100).toFixed(1)}% of total
          </p>
        </div>
      </div>
    </div>
  );
}
