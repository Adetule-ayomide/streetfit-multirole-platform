'use client';

import React from 'react';
import { ManagerSidebar } from '@/components/manager-sidebar';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';

interface ManagerLayoutProps {
  children: React.ReactNode;
}

export const ManagerLayout: React.FC<ManagerLayoutProps> = ({ children }) => {
  const { user } = useAuth();
  const router = useRouter();

  // Check if user is authenticated and is a manager
  React.useEffect(() => {
    if (user && user.role !== 'manager') {
      router.push('/');
    }
  }, [user, router]);

  if (!user || user.role !== 'manager') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900">Access Denied</h1>
          <p className="text-slate-600 mt-2">You must be logged in as a manager to access this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <ManagerSidebar />
      <main className="flex-1">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
};
