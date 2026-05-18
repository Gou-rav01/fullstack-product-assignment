import React from 'react';
import { useState, useEffect, useCallback } from 'react';
import useProducts from '../hooks/useProducts';
import useDebounce from '../hooks/useDebounce';
import { productsApi } from '../services/api';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import CategoryCombobox from '../components/CategoryCombobox';
import PriceRangeSlider from '../components/PriceRangeSlider';
import ConfirmModal from '../components/ConfirmModal';
import Pagination from '../components/Pagination';
import Spinner from '../components/Spinner';
import Toast from '../components/Toast';
import { DEMO_CATEGORIES, PRICE_RANGE_LIMIT } from '../constants';

const ProductsPage = () => {
  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');
  const [page, setPage] = useState(1);

  const [editTarget, setEditTarget] = useState(undefined);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [mutating, setMutating] = useState(false);
  const [toast, setToast] = useState(null);
  const [categories, setCategories] = useState(DEMO_CATEGORIES);

  const debouncedSearch = useDebounce(search, 400);
  const debouncedMin = useDebounce(minPrice, 400);
  const debouncedMax = useDebounce(maxPrice, 400);

  const params = {
    page,
    limit: 10,
    search: debouncedSearch,
    category: selectedCategories,
    minPrice: debouncedMin,
    maxPrice: debouncedMax,
    sortBy,
    order,
  };

  const { products, pagination, loading, error, refetch } = useProducts(params);

  const loadCategories = useCallback(async () => {
    try {
      const data = await productsApi.categories();
      setCategories(data.data?.length ? data.data : DEMO_CATEGORIES);
    } catch {
      setCategories(DEMO_CATEGORIES);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadCategories();
  }, [loadCategories]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  const handleFilterChange = useCallback((setter) => (val) => {
    setter(val);
    setPage(1);
  }, []);

  const handlePriceRangeChange = useCallback((nextMin, nextMax) => {
    setMinPrice(nextMin);
    setMaxPrice(nextMax);
    setPage(1);
  }, []);

  const handleCreate = async (body) => {
    setMutating(true);
    try {
      await productsApi.create(body);
      setEditTarget(undefined);
      showToast('Product created successfully');
      loadCategories();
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
      loadCategories();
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
          className="btn btn-primary btn-md"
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
            className="form-control filter-control col-span-1 sm:col-span-2 lg:col-span-1"
          />
          <CategoryCombobox
            value={selectedCategories}
            onChange={handleFilterChange(setSelectedCategories)}
            categories={categories}
            placeholder="Category"
            allowClear
            multiple
            inputClassName="form-control filter-control"
          />
          <PriceRangeSlider
            minPrice={minPrice}
            maxPrice={maxPrice}
            limit={PRICE_RANGE_LIMIT}
            onChange={handlePriceRangeChange}
          />
          <div className="flex gap-2">
            <select
              value={sortBy}
              onChange={(e) => { setSortBy(e.target.value); setPage(1); }}
              className="form-control filter-control"
            >
              <option value="createdAt">Date</option>
              <option value="name">Name</option>
              <option value="price">Price</option>
              <option value="stock">Stock</option>
            </select>
            <select
              value={order}
              onChange={(e) => { setOrder(e.target.value); setPage(1); }}
              className="form-control filter-control"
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
          <button onClick={refetch} className="btn btn-secondary btn-sm mt-3">Try again</button>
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
          categories={categories}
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
