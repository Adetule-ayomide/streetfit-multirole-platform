'use client';

import React, { useState, useEffect } from 'react';
import { Product } from '@/lib/types';

interface StockAdjustmentModalProps {
  product: Product;
  onClose: () => void;
  onAdjust: (newStock: number) => void;
}

const StockAdjustmentModal: React.FC<StockAdjustmentModalProps> = ({
  product,
  onClose,
  onAdjust,
}) => {
  const [newStock, setNewStock] = useState(product.stock?.toString() ?? '0');
  const [adjustmentType, setAdjustmentType] = useState<'set' | 'add' | 'reduce'>('set');
  const [adjustmentValue, setAdjustmentValue] = useState('');
  const [error, setError] = useState('');

  const handleAdjust = () => {
    setError('');

    if (adjustmentType === 'set') {
      const value = parseInt(newStock);
      if (isNaN(value) || value < 0) {
        setError('Stock value must be 0 or greater');
        return;
      }
      onAdjust(value);
    } else {
      const value = parseInt(adjustmentValue);
      if (isNaN(value) || value <= 0) {
        setError(`Adjustment value must be greater than 0`);
        return;
      }

      let calculatedStock = product.stock ?? 0;
      if (adjustmentType === 'add') {
        calculatedStock += value;
      } else if (adjustmentType === 'reduce') {
        calculatedStock = Math.max(0, calculatedStock - value);
      }

      onAdjust(calculatedStock);
    }
  };

  const previewStock =
    adjustmentType === 'set'
      ? parseInt(newStock) || 0
      : adjustmentType === 'add'
        ? (product.stock ?? 0) + (parseInt(adjustmentValue) || 0)
        : Math.max(0, (product.stock ?? 0) - (parseInt(adjustmentValue) || 0));

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        {/* Header */}
        <div className="border-b border-slate-200 p-6">
          <h2 className="text-2xl font-bold text-slate-900">Adjust Stock</h2>
          <p className="text-slate-600 mt-1">{product.name}</p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Current Stock */}
          <div className="bg-slate-50 rounded-lg p-4">
            <p className="text-sm text-slate-600 font-medium">Current Stock</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">{product.stock}</p>
            <p className="text-xs text-slate-500 mt-1">units</p>
          </div>

          {/* Adjustment Type */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Adjustment Type
            </label>
            <div className="space-y-2">
              {['set', 'add', 'reduce'].map((type) => (
                <label
                  key={type}
                  className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50"
                >
                  <input
                    type="radio"
                    name="adjustmentType"
                    value={type}
                    checked={adjustmentType === type}
                    onChange={(e) => setAdjustmentType(e.target.value as 'set' | 'add' | 'reduce')}
                    className="w-4 h-4"
                  />
                  <div>
                    <p className="font-medium text-slate-900 capitalize">{type} Stock</p>
                    <p className="text-xs text-slate-600">
                      {type === 'set' && 'Set exact stock level'}
                      {type === 'add' && 'Add units to current stock'}
                      {type === 'reduce' && 'Remove units from current stock'}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Input */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              {adjustmentType === 'set' ? 'New Stock Level' : 'Adjustment Value'}
            </label>
            <input
              type="number"
              min="0"
              value={adjustmentType === 'set' ? newStock : adjustmentValue}
              onChange={(e) => {
                if (adjustmentType === 'set') {
                  setNewStock(e.target.value);
                } else {
                  setAdjustmentValue(e.target.value);
                }
              }}
              className={`w-full px-4 py-2 text-slate-900 border rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent ${
                error ? 'border-red-500' : 'border-slate-300'
              }`}
              placeholder="0"
            />
            {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
          </div>

          {/* Preview */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
            <p className="text-sm text-emerald-900 font-medium">Preview</p>
            <div className="flex items-baseline gap-2 mt-3">
              <p className="text-2xl font-bold text-emerald-600">{product.stock ?? 0}</p>
              <span className="text-slate-600">→</span>
              <p className="text-2xl font-bold text-emerald-600">{previewStock}</p>
            </div>
            <p className="text-xs text-emerald-700 mt-2">
              {previewStock > (product.stock ?? 0)
                ? `+${previewStock - (product.stock ?? 0)} units`
                : previewStock < (product.stock ?? 0)
                  ? `-${(product.stock ?? 0) - previewStock} units`
                  : 'No change'}
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 p-6 border-t border-slate-200 bg-slate-50">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-semibold hover:bg-white transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleAdjust}
            className="flex-1 px-4 py-2 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-colors"
          >
            Update Stock
          </button>
        </div>
      </div>
    </div>
  );
};

export default StockAdjustmentModal;
