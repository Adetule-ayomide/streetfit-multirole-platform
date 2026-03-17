'use client';

import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { setProducts } from '@/lib/redux/slices/productsSlice';
import { MOCK_PRODUCTS } from '@/lib/mock-data';
import InventoryTable from '@/components/manager/inventory-table';

export default function AdminInventoryPage() {
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products.items);

  useEffect(() => {
    if (products.length === 0) {
      dispatch(setProducts(MOCK_PRODUCTS));
    }
  }, [dispatch, products.length]);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Inventory Management</h1>
        <p className="text-slate-600 mt-1">
          Monitor and adjust product stock levels with admin privileges
        </p>
      </div>

      <InventoryTable products={products} />
    </div>
  );
}
