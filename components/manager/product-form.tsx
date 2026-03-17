'use client';

import React, { useState, useEffect } from 'react';
import { useAppDispatch } from '@/lib/redux/hooks';
import { addProduct, updateProduct } from '@/lib/redux/slices/productsSlice';
import { Product, Category } from '@/lib/types';

interface ProductFormProps {
  mode: 'add' | 'edit';
  product?: Product;
  onClose: () => void;
}

const DEFAULT_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const ProductForm: React.FC<ProductFormProps> = ({ mode, product, onClose }) => {
  const dispatch = useAppDispatch();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: '',
    sizes: DEFAULT_SIZES,
    status: 'active',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (mode === 'edit' && product) {
      setFormData({
        name: product.name,
        description: product.description ?? "",
        price: product.price.toString(),
        category: product.category,
        stock: product.stock?.toString() ?? "",
        sizes: product.sizes ?? DEFAULT_SIZES,
        status: product.status ?? "active",
      });
    }
  }, [mode, product]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Product name is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.price || parseFloat(formData.price) <= 0)
      newErrors.price = 'Price must be greater than 0';
    if (!formData.category.trim()) newErrors.category = 'Category is required';
    if (!formData.stock || parseInt(formData.stock) < 0)
      newErrors.stock = 'Stock must be 0 or greater';
    if (formData.sizes.length === 0) newErrors.sizes = 'At least one size is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    const newProduct: Product = {
      id: product?.id || `prod-${Date.now()}`,
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),
      category: formData.category as Category,
      stock: parseInt(formData.stock),
      sizes: formData.sizes,
      status: formData.status,
      images: product?.images || [],
      createdAt: product?.createdAt || new Date().toISOString(),
    };

    if (mode === 'add') {
      dispatch(addProduct(newProduct));
      // Log activity
      dispatch({
        type: 'activityLogs/addLog',
        payload: {
          id: `log-${Date.now()}`,
          action: 'product_created',
          performedBy: 'admin@streetfit.com',
          role: 'admin',
          timestamp: new Date().toISOString(),
          description: `Created product: ${newProduct.name}`,
          metadata: { productId: newProduct.id },
        },
      });
    } else {
      dispatch(updateProduct(newProduct));
      // Log activity
      dispatch({
        type: 'activityLogs/addLog',
        payload: {
          id: `log-${Date.now()}`,
          action: 'product_updated',
          performedBy: 'admin@streetfit.com',
          role: 'admin',
          timestamp: new Date().toISOString(),
          description: `Updated product: ${newProduct.name}`,
          metadata: { productId: newProduct.id },
        },
      });
    }

    onClose();
  };

  const toggleSize = (size: string) => {
    setFormData((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-slate-900">
            {mode === 'add' ? 'Add New Product' : 'Edit Product'}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-700 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Product Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, name: e.target.value }))
              }
              className={`w-full px-4 py-2 text-slate-900 border rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent ${
                errors.name ? 'border-red-500' : 'border-slate-300'
              }`}
              placeholder="Enter product name"
            />
            {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, description: e.target.value }))
              }
              rows={4}
              className={`w-full px-4 py-2 text-slate-900 border rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent ${
                errors.description ? 'border-red-500' : 'border-slate-300'
              }`}
              placeholder="Enter product description"
            />
            {errors.description && (
              <p className="text-red-600 text-sm mt-1">{errors.description}</p>
            )}
          </div>

          {/* Price & Stock */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Price (USD) *
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, price: e.target.value }))
                }
                className={`w-full px-4 py-2 text-slate-900 border rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent ${
                  errors.price ? 'border-red-500' : 'border-slate-300'
                }`}
                placeholder="0.00"
              />
              {errors.price && <p className="text-red-600 text-sm mt-1">{errors.price}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Stock *
              </label>
              <input
                type="number"
                value={formData.stock}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, stock: e.target.value }))
                }
                className={`w-full px-4 py-2 text-slate-900 border rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent ${
                  errors.stock ? 'border-red-500' : 'border-slate-300'
                }`}
                placeholder="0"
              />
              {errors.stock && <p className="text-red-600 text-sm mt-1">{errors.stock}</p>}
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Category *
            </label>
            <input
              type="text"
              value={formData.category}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, category: e.target.value }))
              }
              className={`w-full px-4 text-slate-900 py-2 border rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent ${
                errors.category ? 'border-red-500' : 'border-slate-300'
              }`}
              placeholder="e.g., Hoodies, Pants, Shoes"
            />
            {errors.category && (
              <p className="text-red-600 text-sm mt-1">{errors.category}</p>
            )}
          </div>

          {/* Sizes */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Available Sizes *
            </label>
            <div className="flex flex-wrap gap-2">
              {DEFAULT_SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => toggleSize(size)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    formData.sizes.includes(size)
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-200 text-slate-900 hover:bg-slate-300'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            {errors.sizes && <p className="text-red-600 text-sm mt-2">{errors.sizes}</p>}
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Status
            </label>
            <div className="flex gap-4">
              {['active', 'inactive'].map((status) => (
                <label key={status} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="status"
                    value={status}
                    checked={formData.status === status}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        status: e.target.value as 'active' | 'inactive',
                      }))
                    }
                    className="w-4 h-4"
                  />
                  <span className="text-slate-700 capitalize">{status}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-6 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-colors"
            >
              {mode === 'add' ? 'Create Product' : 'Update Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
