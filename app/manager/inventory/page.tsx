'use client';

import React, { useEffect, useState } from 'react';
import { ManagerLayout } from '@/components/manager-layout';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import {
  setProducts,
  setLoading as setProductsLoading,
} from '@/lib/redux/slices/productsSlice';
import { updateStock } from '@/lib/redux/slices/inventorySlice';
import { MOCK_PRODUCTS, getInventoryFromProducts } from '@/lib/mock-data';
import InventoryTable from '@/components/manager/inventory-table';
import StockAdjustmentModal from '@/components/manager/stock-adjustment-modal';
import { Product } from '@/lib/types';

const ManagerInventory: React.FC = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products.items);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [sortBy, setSortBy] = useState<'name' | 'stock' | 'category'>('name');

  // Initialize products
  useEffect(() => {
    dispatch(setProductsLoading(true));
    setTimeout(() => {
      dispatch(setProducts(MOCK_PRODUCTS));
      dispatch(setProductsLoading(false));
    }, 300);
  }, [dispatch]);

  // Calculate inventory stats
  const totalStock = products.reduce((sum, p) => sum + (p.stock ?? 0), 0);
  const lowStockCount = products.filter((p) => (p.stock ?? 0) < 5).length;
  const outOfStockCount = products.filter((p) => (p.stock ?? 0) === 0).length;

  // Sort products
  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'stock') return (a.stock ?? 0) - (b.stock ?? 0);
    if (sortBy === 'category') return a.category.localeCompare(b.category);
    return 0;
  });

  const handleStockAdjustment = (productId: string, newStock: number) => {
    dispatch(updateStock({ productId, quantity: newStock }));
  };

  return (
    <ManagerLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Inventory Management</h1>
          <p className="text-slate-600 mt-1">Monitor stock levels and manage inventory</p>
        </div>

        {/* Stock Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg p-6 border border-slate-200">
            <p className="text-sm font-medium text-slate-600">Total Stock</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">{totalStock}</p>
            <p className="text-xs text-slate-600 mt-2">units across all products</p>
          </div>

          <div className="bg-emerald-50 rounded-lg p-6 border border-emerald-200">
            <p className="text-sm font-medium text-emerald-900">In Stock</p>
            <p className="text-3xl font-bold text-emerald-600 mt-2">
              {products.filter((p) => (p.stock ?? 0) > 0).length}
            </p>
            <p className="text-xs text-emerald-700 mt-2">products with stock</p>
          </div>

          <div
            className={`rounded-lg p-6 border ${
              lowStockCount > 0
                ? 'bg-yellow-50 border-yellow-200'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <p
              className={`text-sm font-medium ${lowStockCount > 0 ? 'text-yellow-900' : 'text-slate-600'}`}
            >
              Low Stock
            </p>
            <p
              className={`text-3xl font-bold mt-2 ${lowStockCount > 0 ? 'text-yellow-600' : 'text-slate-900'}`}
            >
              {lowStockCount}
            </p>
            <p className={`text-xs mt-2 ${lowStockCount > 0 ? 'text-yellow-700' : 'text-slate-600'}`}>
              less than 5 units
            </p>
          </div>

          <div className="bg-red-50 rounded-lg p-6 border border-red-200">
            <p className="text-sm font-medium text-red-900">Out of Stock</p>
            <p className="text-3xl font-bold text-red-600 mt-2">{outOfStockCount}</p>
            <p className="text-xs text-red-700 mt-2">unable to sell</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-between items-center">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Sort by:
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'name' | 'stock' | 'category')}
              className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
            >
              <option value="name">Product Name</option>
              <option value="stock">Stock Level</option>
              <option value="category">Category</option>
            </select>
          </div>

          {/* Legend */}
          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-slate-600">In Stock</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-slate-600">Low Stock</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-slate-600">Out of Stock</span>
            </div>
          </div>
        </div>

        {/* Inventory Table */}
        <InventoryTable
          products={sortedProducts}
          onAdjustStock={setSelectedProduct}
        />
      </div>

      {/* Stock Adjustment Modal */}
      {selectedProduct && (
        <StockAdjustmentModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAdjust={(newStock) => {
            handleStockAdjustment(selectedProduct.id, newStock);
            setSelectedProduct(null);
          }}
        />
      )}
    </ManagerLayout>
  );
};

export default ManagerInventory;
