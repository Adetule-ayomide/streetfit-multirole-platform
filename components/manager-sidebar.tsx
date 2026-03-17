'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';

export const ManagerSidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const menuItems = [
    {
      label: 'Dashboard',
      href: '/manager/dashboard',
      icon: '📊',
    },
    {
      label: 'Products',
      href: '/manager/products',
      icon: '📦',
    },
    {
      label: 'Orders',
      href: '/manager/orders',
      icon: '🧾',
    },
    {
      label: 'Inventory',
      href: '/manager/inventory',
      icon: '📈',
    },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold">StreetFit</h1>
        <p className="text-sm text-slate-400 mt-1">Store Manager</p>
      </div>

      {/* User Info */}
      {user && (
        <div className="p-4 bg-slate-800">
          <p className="text-sm text-slate-300">Logged in as</p>
          <p className="font-semibold truncate">{user.email}</p>
          <p className="text-xs text-slate-400 mt-1 capitalize">{user.role}</p>
        </div>
      )}

      {/* Menu Items */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
              >
                <span className="text-xl">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-slate-700">
        <button
          onClick={handleLogout}
          className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-medium transition-colors"
        >
          Logout
        </button>
      </div>
    </div>
  );
};
