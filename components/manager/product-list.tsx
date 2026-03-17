'use client';

import React from 'react';
import { Product } from '@/lib/types';

interface ProductListProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, onEdit, onDelete }) => {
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
              <th className="text-left py-4 px-6 font-semibold text-slate-700">Price</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-700">Stock</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-700">Category</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-700">Status</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="py-4 px-6">
                  <div>
                    <p className="font-medium text-slate-900">{product.name}</p>
                    <p className="text-sm text-slate-600 mt-1">{product.id}</p>
                  </div>
                </td>
                <td className="py-4 px-6 font-semibold text-slate-900">
                  ${product.price.toFixed(2)}
                </td>
                <td className="py-4 px-6">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      product.stock === 0
                        ? 'bg-red-100 text-red-800'
                        : product.stock && product.stock < 5
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-green-100 text-green-800'
                    }`}
                  >
                    {product.stock} units
                  </span>
                </td>
                <td className="py-4 px-6 text-slate-700">{product.category}</td>
                <td className="py-4 px-6">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      product.status === 'active'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    {product.status && `${product.status.charAt(0).toUpperCase() + product.status.slice(1)}`}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <div className="flex gap-2">
                    <button
                      onClick={() => onEdit(product)}
                      className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(product)}
                      className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm font-medium transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductList;
