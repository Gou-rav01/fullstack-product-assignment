import React from 'react';
import { useState, useEffect } from 'react';
import CategoryCombobox from './CategoryCombobox';

const EMPTY = { name: '', description: '', price: '', category: '', stock: '0', sku: '', imageUrl: '', isActive: true };

const ProductModal = ({ product, categories = [], onClose, onSubmit, loading }) => {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || '',
        description: product.description || '',
        price: product.price ?? '',
        category: product.category || '',
        stock: product.stock ?? '0',
        sku: product.sku || '',
        imageUrl: product.imageUrl || '',
        isActive: product.isActive ?? true,
      });
    } else {
      setForm(EMPTY);
    }
    setErrors({});
  }, [product]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (form.price === '' || isNaN(Number(form.price)) || Number(form.price) < 0) e.price = 'Valid price required';
    if (!form.category.trim()) e.category = 'Category is required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit({
      ...form,
      price: parseFloat(form.price),
      stock: parseInt(form.stock, 10) || 0,
    });
  };

  const field = (label, key, type = 'text', extra = {}) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        value={form[key]}
        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
        className={`form-control px-3 py-2 ${errors[key] ? 'border-red-400' : ''}`}
        {...extra}
      />
      {errors[key] && <p className="text-red-500 text-xs mt-1">{errors[key]}</p>}
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b">
          <h2 className="text-lg font-semibold text-gray-900">
            {product ? 'Edit Product' : 'Add Product'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {field('Product Name *', 'name', 'text', { placeholder: 'e.g. Wireless Headphones' })}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows={3}
              className="form-control px-3 py-2"
              placeholder="Product description..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {field('Price ($) *', 'price', 'number', { step: '0.01', min: '0', placeholder: '0.00' })}
            {field('Stock', 'stock', 'number', { min: '0', step: '1' })}
          </div>

          <CategoryCombobox
            label="Category *"
            value={form.category}
            onChange={(category) => setForm((f) => ({ ...f, category }))}
            categories={categories}
            placeholder="e.g. Electronics"
            error={errors.category}
            inputClassName={`form-control px-3 py-2 ${errors.category ? 'border-red-400' : ''}`}
          />

          <div className="grid grid-cols-2 gap-4">
            {field('SKU', 'sku', 'text', { placeholder: 'e.g. WH-001' })}
            {field('Image URL', 'imageUrl', 'url', { placeholder: 'https://...' })}
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="isActive"
              checked={form.isActive}
              onChange={(e) => setForm((f) => ({ ...f, isActive: e.target.checked }))}
              className="h-4 w-4 text-blue-600 rounded cursor-pointer"
            />
            <label htmlFor="isActive" className="text-sm text-gray-700">Active</label>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary btn-md flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-md flex-1"
            >
              {loading ? 'Saving...' : product ? 'Update Product' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
