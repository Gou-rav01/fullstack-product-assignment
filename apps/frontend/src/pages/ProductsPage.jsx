import React from 'react';
import { useState, useCallback } from 'react';
import useProducts from '../hooks/useProducts';
import useDebounce from '../hooks/useDebounce';
import { productsApi } from '../services/api';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import ConfirmModal from '../components/ConfirmModal';
import Pagination from '../components/Pagination';
import Spinner from '../components/Spinner';
import Toast from '../components/Toast';

const ProductsPage = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');
  const [page, setPage] = useState(1);

  const [editTarget, setEditTarget] = useState(undefined);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [mutating, setMutating] = useState(false);
  const [toast, setToast] = useState(null);

  const debouncedSearch = useDebounce(search, 400);
  const debouncedMin = useDebounce(minPrice, 400);
  const debouncedMax = useDebounce(maxPrice, 400);

  const params = {
    page,
    limit: 10,
    search: debouncedSearch,
    category,
    minPrice: debouncedMin,
    maxPrice: debouncedMax,
    sortBy,
    order,
  };

  const { products, pagination, loading, error, refetch } = useProducts(params);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  const handleFilterChange = useCallback((setter) => (val) => {
    setter(val);
    setPage(1);
  }, []);

  const handleCreate = async (body) => {
    setMutating(true);
    try {
      await productsApi.create(body);
      setEditTarget(undefined);
      showToast('Product created successfully');
      refetch();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setMutating(false);
    }
  };

  const handleUpdate = async (body) => {
    setMutating(true);
    try {
      await productsApi.update(editTarget._id, body);
      setEditTarget(undefined);
      showToast('Product updated successfully');
      refetch();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setMutating(false);
    }
  };

  const handleDelete = async () => {
    setMutating(true);
    try {
      await productsApi.remove(deleteTarget._id);
      setDeleteTarget(null);
      showToast('Product deleted successfully');
      refetch();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setMutating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-500 text-sm mt-0.5">{pagination.total} products total</p>
        </div>
        <button
          onClick={() => setEditTarget(null)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          + Add Product
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => handleFilterChange(setSearch)(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 col-span-1 sm:col-span-2 lg:col-span-1"
          />
          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => handleFilterChange(setCategory)(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Min $"
              value={minPrice}
              onChange={(e) => handleFilterChange(setMinPrice)(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            />
            <input
              type="number"
              placeholder="Max $"
              value={maxPrice}
              onChange={(e) => handleFilterChange(setMaxPrice)(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={sortBy}
              onChange={(e) => { setSortBy(e.target.value); setPage(1); }}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            >
              <option value="createdAt">Date</option>
              <option value="name">Name</option>
              <option value="price">Price</option>
              <option value="stock">Stock</option>
            </select>
            <select
              value={order}
              onChange={(e) => { setOrder(e.target.value); setPage(1); }}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            >
              <option value="desc">Desc</option>
              <option value="asc">Asc</option>
            </select>
          </div>
        </div>
      </div>

      {loading && (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      )}

      {error && !loading && (
        <div className="bg-red-50 text-red-700 rounded-xl p-6 text-center">
          <p className="font-medium">Failed to load products</p>
          <p className="text-sm mt-1">{error}</p>
          <button onClick={refetch} className="mt-3 text-sm underline hover:no-underline">Try again</button>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="text-center py-16 text-gray-500">
          <div className="text-5xl mb-4">📦</div>
          <p className="font-medium text-gray-700">No products found</p>
          <p className="text-sm mt-1">Try adjusting your search or filters</p>
        </div>
      )}

      {!loading && !error && products.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {products.map((p) => (
              <ProductCard
                key={p._id}
                product={p}
                onEdit={setEditTarget}
                onDelete={setDeleteTarget}
              />
            ))}
          </div>
          <Pagination pagination={pagination} onPageChange={setPage} />
        </>
      )}

      {editTarget !== undefined && (
        <ProductModal
          product={editTarget}
          loading={mutating}
          onClose={() => setEditTarget(undefined)}
          onSubmit={editTarget ? handleUpdate : handleCreate}
        />
      )}

      {deleteTarget && (
        <ConfirmModal
          message={`Are you sure you want to delete "${deleteTarget.name}"? This cannot be undone.`}
          loading={mutating}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default ProductsPage;
