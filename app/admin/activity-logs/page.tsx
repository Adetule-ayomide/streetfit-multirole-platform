'use client';

import React, { useState, useMemo } from 'react';
import { useAppSelector } from '@/lib/redux/hooks';
import { ActivityLog, ActivityAction } from '@/lib/types';

export default function AdminActivityLogsPage() {
  const activityLogs = useAppSelector((state) => state.activityLogs.logs);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAction, setFilterAction] = useState<ActivityAction | 'all'>('all');
  const [filterRole, setFilterRole] = useState<'all' | 'admin' | 'manager'>('all');

  const filteredLogs = useMemo(() => {
    return activityLogs.filter((log) => {
      const matchesSearch =
        log.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.performedBy.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesAction = filterAction === 'all' || log.action === filterAction;
      const matchesRole = filterRole === 'all' || log.role === filterRole;

      return matchesSearch && matchesAction && matchesRole;
    });
  }, [activityLogs, searchTerm, filterAction, filterRole]);

  const actionLabels: Record<ActivityAction, string> = {
    product_created: 'Product Created',
    product_updated: 'Product Updated',
    product_deleted: 'Product Deleted',
    order_created: 'Order Created',
    order_updated: 'Order Updated',
    order_cancelled: 'Order Cancelled',
    stock_adjusted: 'Stock Adjusted',
    manager_created: 'Manager Created',
    manager_updated: 'Manager Updated',
    manager_deactivated: 'Manager Deactivated',
    settings_updated: 'Settings Updated',
  };

  const actionIcons: Record<ActivityAction, string> = {
    product_created: '📦',
    product_updated: '✏️',
    product_deleted: '🗑️',
    order_created: '🛒',
    order_updated: '📝',
    order_cancelled: '❌',
    stock_adjusted: '📊',
    manager_created: '👤',
    manager_updated: '✏️',
    manager_deactivated: '🚫',
    settings_updated: '⚙️',
  };

  const actionColors: Record<ActivityAction, string> = {
    product_created: 'bg-green-100 text-green-700',
    product_updated: 'bg-blue-100 text-blue-700',
    product_deleted: 'bg-red-100 text-red-700',
    order_created: 'bg-purple-100 text-purple-700',
    order_updated: 'bg-blue-100 text-blue-700',
    order_cancelled: 'bg-red-100 text-red-700',
    stock_adjusted: 'bg-yellow-100 text-yellow-700',
    manager_created: 'bg-green-100 text-green-700',
    manager_updated: 'bg-blue-100 text-blue-700',
    manager_deactivated: 'bg-red-100 text-red-700',
    settings_updated: 'bg-slate-100 text-slate-700',
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Activity Logs</h1>
        <p className="text-slate-600 mt-1">
          Complete audit trail of all system actions and changes
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Search</label>
            <input
              type="text"
              placeholder="Search logs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Action Type</label>
            <select
              value={filterAction}
              onChange={(e) => setFilterAction(e.target.value as ActivityAction | 'all')}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
            >
              <option value="all">All Actions</option>
              {Object.entries(actionLabels).map(([action, label]) => (
                <option key={action} value={action}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Role</label>
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value as 'all' | 'admin' | 'manager')}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
            >
              <option value="all">All Roles</option>
              <option value="admin">Admin</option>
              <option value="manager">Manager</option>
            </select>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">Total Logs</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{activityLogs.length}</p>
            </div>
            <span className="text-3xl">📝</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">Admin Actions</p>
              <p className="text-2xl font-bold text-yellow-600 mt-1">
                {activityLogs.filter((l) => l.role === 'admin').length}
              </p>
            </div>
            <span className="text-3xl">👑</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">Manager Actions</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">
                {activityLogs.filter((l) => l.role === 'manager').length}
              </p>
            </div>
            <span className="text-3xl">👤</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">Today's Logs</p>
              <p className="text-2xl font-bold text-green-600 mt-1">
                {
                  activityLogs.filter((log) => {
                    const logDate = new Date(log.timestamp);
                    const today = new Date();
                    return logDate.toDateString() === today.toDateString();
                  }).length
                }
              </p>
            </div>
            <span className="text-3xl">📅</span>
          </div>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">
                  Action
                </th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">
                  Description
                </th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">
                  Performed By
                </th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">
                  Role
                </th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">
                  Timestamp
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => (
                <tr key={log.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{actionIcons[log.action]}</span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          actionColors[log.action]
                        }`}
                      >
                        {actionLabels[log.action]}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-slate-900">{log.description}</td>
                  <td className="py-4 px-6 text-slate-700">{log.performedBy}</td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        log.role === 'admin'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {log.role.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-600">
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredLogs.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            {searchTerm || filterAction !== 'all' || filterRole !== 'all'
              ? 'No logs found matching your filters.'
              : 'No activity logs yet.'}
          </div>
        )}
      </div>

      {/* Info Box */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex gap-3">
          <span className="text-2xl">ℹ️</span>
          <div>
            <h3 className="font-semibold text-blue-900 mb-1">About Activity Logs</h3>
            <p className="text-sm text-blue-800">
              Activity logs capture all critical system actions for audit purposes. Logs cannot be
              deleted and are permanently stored for compliance and tracking. Use filters above to
              narrow down specific actions or users.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
