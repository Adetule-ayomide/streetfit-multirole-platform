'use client';

import React from 'react';
import { Product } from '@/lib/types';

interface InventoryTableProps {
  products: Product[];
  onAdjustStock: (product: Product) => void;
}

const getStockStatus = (stock: number): { color: string; label: string; icon: string } => {
  if (stock === 0) {
    return { color: 'text-red-600 bg-red-50', label: 'Out of Stock', icon: '❌' };
  }
  if (stock < 5) {
    return { color: 'text-yellow-600 bg-yellow-50', label: 'Low Stock', icon: '⚠️' };
  }
  return { color: 'text-emerald-600 bg-emerald-50', label: 'In Stock', icon: '✓' };
};

const InventoryTable: React.FC<InventoryTableProps> = ({ products, onAdjustStock }) => {
  if (products.length === 0) {
    return (
      <div className="bg-white rounded-lg p-12 border border-slate-200 text-center">
        <p className="text-slate-600 text-lg">No products found</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="text-left py-4 px-6 font-semibold text-slate-700">Product</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-700">Category</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-700">Current Stock</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-700">Status</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const status = getStockStatus(product.stock ?? 0);
              return (
                <tr key={product.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-4 px-6">
                    <div>
                      <p className="font-medium text-slate-900">{product.name}</p>
                      <p className="text-sm text-slate-600 mt-1">{product.id}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-slate-700">{product.category}</td>
                  <td className="py-4 px-6">
                    <p className="text-2xl font-bold text-slate-900">{product.stock}</p>
                    <p className="text-xs text-slate-500 mt-1">units</p>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${status.color}`}
                    >
                      {status.icon} {status.label}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <button
                      onClick={() => onAdjustStock(product)}
                      className="px-4 py-2 bg-slate-900 text-white rounded hover:bg-slate-800 text-sm font-medium transition-colors"
                    >
                      Adjust Stock
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryTable;
