'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';

export const AdminSidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const menuItems = [
    {
      label: 'Dashboard',
      href: '/admin/dashboard',
      icon: '📊',
    },
    {
      label: 'Products',
      href: '/admin/products',
      icon: '📦',
    },
    {
      label: 'Orders',
      href: '/admin/orders',
      icon: '🧾',
    },
    {
      label: 'Inventory',
      href: '/admin/inventory',
      icon: '📈',
    },
    {
      label: 'Analytics',
      href: '/admin/analytics',
      icon: '💰',
    },
    {
      label: 'Managers',
      href: '/admin/managers',
      icon: '👥',
    },
    {
      label: 'Activity Logs',
      href: '/admin/activity-logs',
      icon: '📝',
    },
    {
      label: 'Settings',
      href: '/admin/settings',
      icon: '⚙️',
    },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <div className="w-64 bg-slate-900 text-white min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold">StreetFit</h1>
        <p className="text-sm text-slate-400 mt-1">Admin Panel</p>
      </div>

      {/* User Info */}
      {user && (
        <div className="p-4 bg-slate-800">
          <p className="text-sm text-slate-300">Logged in as</p>
          <p className="font-semibold truncate">{user.email}</p>
          <div className="mt-1 flex items-center gap-2">
            <span className="px-2 py-0.5 bg-yellow-600 text-xs rounded-full font-semibold">
              ADMIN
            </span>
          </div>
        </div>
      )}

      {/* Menu Items */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive(item.href)
                    ? 'bg-slate-800 text-white font-semibold'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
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
