'use client';

import React from 'react';
import { useAppDispatch } from '@/lib/redux/hooks';
import { deleteProduct } from '@/lib/redux/slices/productsSlice';
import { Product } from '@/lib/types';

interface DeleteConfirmationModalProps {
  product: Product;
  onConfirm: () => void;
}

const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({
  product,
  onConfirm,
}) => {
  const dispatch = useAppDispatch();

  const handleConfirmDelete = () => {
    dispatch(deleteProduct(product.id));
    onConfirm();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        {/* Header */}
        <div className="bg-red-50 border-b border-red-200 p-6">
          <h2 className="text-xl font-bold text-red-900">Delete Product</h2>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <p className="text-slate-700">
            Are you sure you want to delete <span className="font-semibold">{product.name}</span>?
          </p>
          <p className="text-sm text-slate-600">
            This action cannot be undone. The product will be permanently removed from your catalog.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 p-6 border-t border-slate-200 bg-slate-50">
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-semibold hover:bg-white transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirmDelete}
            className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            Delete Product
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;
