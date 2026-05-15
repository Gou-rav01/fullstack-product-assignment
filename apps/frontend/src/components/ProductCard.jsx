import React from 'react';

const ProductCard = ({ product, onEdit, onDelete }) => {
  const { name, description, price, category, stock, isActive, imageUrl } = product;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      {imageUrl ? (
        <img src={imageUrl} alt={name} className="w-full h-44 object-cover" />
      ) : (
        <div className="w-full h-44 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
          <span className="text-5xl">📦</span>
        </div>
      )}
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-semibold text-gray-900 text-base leading-tight">{name}</h3>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ml-2 shrink-0 ${isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
            {isActive ? 'Active' : 'Inactive'}
          </span>
        </div>
        <span className="text-xs text-blue-600 font-medium bg-blue-50 px-2 py-0.5 rounded-full">{category}</span>
        {description && <p className="text-gray-500 text-sm mt-2 line-clamp-2">{description}</p>}
        <div className="mt-3 flex items-center justify-between">
          <div>
            <p className="text-xl font-bold text-gray-900">${price.toFixed(2)}</p>
            <p className="text-xs text-gray-400">Stock: {stock}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(product)}
              className="px-3 py-1.5 text-sm bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 font-medium transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(product)}
              className="px-3 py-1.5 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100 font-medium transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
