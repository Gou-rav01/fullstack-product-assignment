import React from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🛍️</span>
          <span className="text-lg font-bold text-gray-900">ProductStore</span>
        </div>
        {user && (
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              {user.name} <span className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full ml-1">{user.role}</span>
            </span>
            <button
              onClick={logout}
              className="text-sm text-gray-600 hover:text-red-600 font-medium transition-colors cursor-pointer"
            >
              Sign out
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
