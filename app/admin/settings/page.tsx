'use client';

import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { Category } from '@/lib/types';

export default function AdminSettingsPage() {
  const dispatch = useAppDispatch();
  const settings = useAppSelector((state) => state.settings.settings);
  
  const [formData, setFormData] = useState({
    storeName: settings.storeName,
    taxRate: settings.taxRate,
    currency: settings.currency,
    maintenanceMode: settings.maintenanceMode,
  });

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    dispatch({
      type: 'settings/updateSettings',
      payload: formData,
    });

    dispatch({
      type: 'activityLogs/addLog',
      payload: {
        id: `log-${Date.now()}`,
        action: 'settings_updated',
        performedBy: 'admin@streetfit.com',
        role: 'admin',
        timestamp: new Date().toISOString(),
        description: 'Updated system settings',
        metadata: { settings: formData },
      },
    });

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleToggleMaintenance = () => {
    setFormData((prev) => ({ ...prev, maintenanceMode: !prev.maintenanceMode }));
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">System Settings</h1>
        <p className="text-slate-600 mt-1">
          Configure store information and system preferences
        </p>
      </div>

      {/* Success Message */}
      {saved && (
        <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">✅</span>
            <p className="text-green-800 font-medium">Settings saved successfully!</p>
          </div>
        </div>
      )}

      {/* Settings Form */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Store Information</h2>

        <div className="space-y-6">
          {/* Store Name */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Store Name
            </label>
            <input
              type="text"
              value={formData.storeName}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, storeName: e.target.value }))
              }
              className="w-full px-4 py-2 text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
              placeholder="StreetFit"
            />
            <p className="text-xs text-slate-500 mt-1">
              This name appears throughout the platform
            </p>
          </div>

          {/* Tax Rate */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Tax Rate (%)
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.taxRate * 100}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  taxRate: parseFloat(e.target.value) / 100,
                }))
              }
              className="w-full px-4 py-2 text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
              placeholder="8.00"
            />
            <p className="text-xs text-slate-500 mt-1">
              Default tax rate applied to orders
            </p>
          </div>

          {/* Currency */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Currency
            </label>
            <select
              value={formData.currency}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, currency: e.target.value }))
              }
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="CAD">CAD ($)</option>
            </select>
            <p className="text-xs text-slate-500 mt-1">
              Currency used for pricing and payments
            </p>
          </div>
        </div>
      </div>

      {/* Maintenance Mode */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Maintenance Mode</h2>

        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-slate-900">Enable Maintenance Mode</h3>
            <p className="text-sm text-slate-600 mt-1">
              When enabled, the store will be inaccessible to customers
            </p>
          </div>
          <button
            onClick={handleToggleMaintenance}
            className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
              formData.maintenanceMode ? 'bg-red-600' : 'bg-slate-300'
            }`}
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                formData.maintenanceMode ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {formData.maintenanceMode && (
          <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <p className="text-red-900 font-semibold">Warning: Maintenance Mode Active</p>
                <p className="text-sm text-red-800 mt-1">
                  Your store is currently in maintenance mode and inaccessible to customers.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Categories Management */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Product Categories</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {settings.categories.map((category) => (
            <div
              key={category}
              className="flex items-center justify-between px-4 py-3 bg-slate-100 rounded-lg"
            >
              <span className="font-medium text-slate-900 capitalize">{category}</span>
              <span className="text-green-600">✓</span>
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-500 mt-4">
          Categories are currently predefined. Custom category management coming soon.
        </p>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="px-8 py-3 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-colors"
        >
          Save Settings
        </button>
      </div>

      {/* System Info */}
      <div className="mt-6 bg-slate-50 border border-slate-200 rounded-lg p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4">System Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-slate-600">Platform Version:</span>
            <span className="ml-2 font-semibold text-slate-900">1.0.0</span>
          </div>
          <div>
            <span className="text-slate-600">Environment:</span>
            <span className="ml-2 font-semibold text-slate-900">Development</span>
          </div>
          <div>
            <span className="text-slate-600">Total Products:</span>
            <span className="ml-2 font-semibold text-slate-900">
              {useAppSelector((state) => state.products.items.length)}
            </span>
          </div>
          <div>
            <span className="text-slate-600">Total Orders:</span>
            <span className="ml-2 font-semibold text-slate-900">
              {useAppSelector((state) => state.orders.items.length)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
