'use client';

import React, { useEffect, useState } from 'react';
import { ManagerLayout } from '@/components/manager-layout';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import {
  setProducts,
  setLoading as setProductsLoading,
} from '@/lib/redux/slices/productsSlice';
import { MOCK_PRODUCTS } from '@/lib/mock-data';
import { Product } from '@/lib/types';
import ProductForm from '@/components/manager/product-form';
import ProductList from '@/components/manager/product-list';
import DeleteConfirmationModal from '@/components/manager/delete-confirmation-modal';

type FormMode = 'add' | 'edit' | null;

const ManagerProducts: React.FC = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products.items);
  const [formMode, setFormMode] = useState<FormMode>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all');

  // Initialize products
  useEffect(() => {
    dispatch(setProductsLoading(true));
    setTimeout(() => {
      dispatch(setProducts(MOCK_PRODUCTS));
      dispatch(setProductsLoading(false));
    }, 300);
  }, [dispatch]);

  const filteredProducts = products.filter((product) => {
    if (filter === 'active') return product.status === 'active';
    if (filter === 'inactive') return product.status === 'inactive';
    return true;
  });

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setFormMode('add');
  };

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    setFormMode('edit');
  };

  const handleCloseForm = () => {
    setFormMode(null);
    setSelectedProduct(null);
  };

  const handleDeleteProduct = (product: Product) => {
    setDeleteTarget(product);
  };

  const handleConfirmDelete = () => {
    // Delete logic will be handled by Redux in the form component
    setDeleteTarget(null);
  };

  const lowStockCount = products.filter((p) => (p.stock ?? 0) < 5).length;

  return (
    <ManagerLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Products</h1>
            <p className="text-slate-600 mt-1">Manage your store inventory and product catalog</p>
          </div>
          <button
            onClick={handleAddProduct}
            className="px-6 py-2 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-colors"
          >
            + Add Product
          </button>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm font-medium text-blue-900">Total Products</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">{products.length}</p>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
            <p className="text-sm font-medium text-emerald-900">Active</p>
            <p className="text-2xl font-bold text-emerald-600 mt-1">
              {products.filter((p) => p.status === 'active').length}
            </p>
          </div>
          <div
            className={`border rounded-lg p-4 ${
              lowStockCount > 0
                ? 'bg-red-50 border-red-200'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <p className={`text-sm font-medium ${lowStockCount > 0 ? 'text-red-900' : 'text-slate-900'}`}>
              Low Stock Items
            </p>
            <p className={`text-2xl font-bold mt-1 ${lowStockCount > 0 ? 'text-red-600' : 'text-slate-600'}`}>
              {lowStockCount}
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex gap-2">
          {(['all', 'active', 'inactive'] as const).map((option) => (
            <button
              key={option}
              onClick={() => setFilter(option)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === option
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
              }`}
            >
              {option.charAt(0).toUpperCase() + option.slice(1)}
            </button>
          ))}
        </div>

        {/* Products List */}
        <ProductList
          products={filteredProducts}
          onEdit={handleEditProduct}
          onDelete={handleDeleteProduct}
        />
      </div>

      {/* Product Form Modal */}
      {formMode && (
        <ProductForm
          mode={formMode}
          product={selectedProduct || undefined}
          onClose={handleCloseForm}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && <DeleteConfirmationModal product={deleteTarget} onConfirm={handleConfirmDelete} />}
    </ManagerLayout>
  );
};

export default ManagerProducts;
