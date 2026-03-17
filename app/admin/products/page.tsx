'use client';

import React, { useEffect, useState } from 'react';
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

export default function AdminProductsPage() {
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

  const handleDeleteProduct = (product: Product) => {
    setDeleteTarget(product);
  };

  const confirmDelete = () => {
    if (deleteTarget) {
      dispatch({ type: 'products/deleteProduct', payload: deleteTarget.id });
      dispatch({
        type: 'activityLogs/addLog',
        payload: {
          id: `log-${Date.now()}`,
          action: 'product_deleted',
          performedBy: 'admin@streetfit.com',
          role: 'admin',
          timestamp: new Date().toISOString(),
          description: `Deleted product: ${deleteTarget.name}`,
          metadata: { productId: deleteTarget.id },
        },
      });
      setDeleteTarget(null);
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Products Management</h1>
        <p className="text-slate-600 mt-1">
          Manage your product catalog with full admin access
        </p>
      </div>

      {/* Filter and Add Button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('active')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'active'
                ? 'bg-green-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            Active
          </button>
          <button
            onClick={() => setFilter('inactive')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'inactive'
                ? 'bg-red-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            Inactive
          </button>
        </div>

        <button
          onClick={handleAddProduct}
          className="px-6 py-2 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-colors"
        >
          + Add Product
        </button>
      </div>

      {/* Product List */}
      <ProductList
        products={filteredProducts}
        onEdit={handleEditProduct}
        onDelete={handleDeleteProduct}
      />

      {/* Product Form Modal */}
      {formMode && (
        <ProductForm
          mode={formMode}
          product={selectedProduct || undefined}
          onClose={() => {
            setFormMode(null);
            setSelectedProduct(null);
          }}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <DeleteConfirmationModal
          product={deleteTarget}
          onConfirm={() => {
            confirmDelete();
            setDeleteTarget(null);
          }}
        />
      )}
    </div>
  );
}
