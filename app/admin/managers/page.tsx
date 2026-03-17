'use client';

import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { Manager } from '@/lib/types';

interface ManagerFormModalProps {
  mode: 'add' | 'edit';
  manager?: Manager;
  onClose: () => void;
}

const ManagerFormModal: React.FC<ManagerFormModalProps> = ({
  mode,
  manager,
  onClose,
}) => {
  const dispatch = useAppDispatch();
  const [formData, setFormData] = useState({
    name: manager?.name || '',
    email: manager?.email || '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Invalid email format';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    const newManager: Manager = {
      id: manager?.id || `mgr-${Date.now()}`,
      name: formData.name,
      email: formData.email,
      role: 'manager',
      status: manager?.status || 'active',
      createdAt: manager?.createdAt || new Date().toISOString(),
    };

    if (mode === 'add') {
      dispatch({ type: 'managers/addManager', payload: newManager });
      dispatch({
        type: 'activityLogs/addLog',
        payload: {
          id: `log-${Date.now()}`,
          action: 'manager_created',
          performedBy: 'admin@streetfit.com',
          role: 'admin',
          timestamp: new Date().toISOString(),
          description: `Created manager account: ${newManager.name}`,
          metadata: { managerId: newManager.id },
        },
      });
    } else {
      dispatch({ type: 'managers/updateManager', payload: newManager });
      dispatch({
        type: 'activityLogs/addLog',
        payload: {
          id: `log-${Date.now()}`,
          action: 'manager_updated',
          performedBy: 'admin@streetfit.com',
          role: 'admin',
          timestamp: new Date().toISOString(),
          description: `Updated manager account: ${newManager.name}`,
          metadata: { managerId: newManager.id },
        },
      });
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        {/* Header */}
        <div className="border-b border-slate-200 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-slate-900">
            {mode === 'add' ? 'Add New Manager' : 'Edit Manager'}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-700 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, name: e.target.value }))
              }
              className={`w-full px-4 py-2 text-slate-900 border rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent ${
                errors.name ? 'border-red-500' : 'border-slate-300'
              }`}
              placeholder="Enter full name"
            />
            {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Email Address *
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, email: e.target.value }))
              }
              className={`w-full px-4 py-2 text-slate-900 border rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent ${
                errors.email ? 'border-red-500' : 'border-slate-300'
              }`}
              placeholder="manager@streetfit.com"
            />
            {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-colors"
            >
              {mode === 'add' ? 'Create Manager' : 'Update Manager'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default function AdminManagersPage() {
  const dispatch = useAppDispatch();
  const managers = useAppSelector((state) => state.managers.managers);
  const [showForm, setShowForm] = useState(false);
  const [editingManager, setEditingManager] = useState<Manager | undefined>(undefined);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredManagers = managers.filter(
    (manager) =>
      manager.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      manager.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEdit = (manager: Manager) => {
    setEditingManager(manager);
    setShowForm(true);
  };

  const handleDeactivate = (managerId: string) => {
    const activeManagers = managers.filter((m) => m.status === 'active');
    
    if (activeManagers.length === 1) {
      alert('Cannot deactivate the last active manager!');
      return;
    }

    if (confirm('Are you sure you want to deactivate this manager?')) {
      dispatch({ type: 'managers/deactivateManager', payload: managerId });
      const manager = managers.find((m) => m.id === managerId);
      dispatch({
        type: 'activityLogs/addLog',
        payload: {
          id: `log-${Date.now()}`,
          action: 'manager_deactivated',
          performedBy: 'admin@streetfit.com',
          role: 'admin',
          timestamp: new Date().toISOString(),
          description: `Deactivated manager account: ${manager?.name}`,
          metadata: { managerId },
        },
      });
    }
  };

  const handleActivate = (managerId: string) => {
    dispatch({ type: 'managers/activateManager', payload: managerId });
    const manager = managers.find((m) => m.id === managerId);
    dispatch({
      type: 'activityLogs/addLog',
      payload: {
        id: `log-${Date.now()}`,
        action: 'manager_updated',
        performedBy: 'admin@streetfit.com',
        role: 'admin',
        timestamp: new Date().toISOString(),
        description: `Activated manager account: ${manager?.name}`,
        metadata: { managerId },
      },
    });
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Manager Accounts</h1>
        <p className="text-slate-600 mt-1">
          Manage store manager accounts and permissions
        </p>
      </div>

      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search managers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border text-slate-900 border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
          />
        </div>
        <button
          onClick={() => {
            setEditingManager(undefined);
            setShowForm(true);
          }}
          className="px-6 py-2 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-colors"
        >
          + Add Manager
        </button>
      </div>

      {/* Managers Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">
                Manager
              </th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">
                Email
              </th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">
                Status
              </th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">
                Last Login
              </th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">
                Created
              </th>
              <th className="text-right py-4 px-6 text-sm font-semibold text-slate-700">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredManagers.map((manager) => (
              <tr key={manager.id} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-700 font-bold">
                      {manager.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="font-medium text-slate-900">{manager.name}</span>
                  </div>
                </td>
                <td className="py-4 px-6 text-slate-700">{manager.email}</td>
                <td className="py-4 px-6">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      manager.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {manager.status}
                  </span>
                </td>
                <td className="py-4 px-6 text-sm text-slate-600">
                  {manager.lastLogin
                    ? new Date(manager.lastLogin).toLocaleDateString()
                    : 'Never'}
                </td>
                <td className="py-4 px-6 text-sm text-slate-600">
                  {new Date(manager.createdAt).toLocaleDateString()}
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => handleEdit(manager)}
                      className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
                    >
                      Edit
                    </button>
                    {manager.status === 'active' ? (
                      <button
                        onClick={() => handleDeactivate(manager.id)}
                        className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors"
                      >
                        Deactivate
                      </button>
                    ) : (
                      <button
                        onClick={() => handleActivate(manager.id)}
                        className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
                      >
                        Activate
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredManagers.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            {searchTerm ? 'No managers found matching your search.' : 'No managers yet.'}
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">Total Managers</p>
              <p className="text-3xl font-bold text-slate-900 mt-1">{managers.length}</p>
            </div>
            <span className="text-4xl">👥</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">Active Managers</p>
              <p className="text-3xl font-bold text-green-600 mt-1">
                {managers.filter((m) => m.status === 'active').length}
              </p>
            </div>
            <span className="text-4xl">✅</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">Inactive Managers</p>
              <p className="text-3xl font-bold text-red-600 mt-1">
                {managers.filter((m) => m.status === 'inactive').length}
              </p>
            </div>
            <span className="text-4xl">❌</span>
          </div>
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <ManagerFormModal
          mode={editingManager ? 'edit' : 'add'}
          manager={editingManager}
          onClose={() => {
            setShowForm(false);
            setEditingManager(undefined);
          }}
        />
      )}
    </div>
  );
}
