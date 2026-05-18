import React from 'react';
import { useId, useMemo, useState } from 'react';

const CategoryCombobox = ({
  value,
  onChange,
  categories = [],
  label,
  placeholder = 'Category',
  error,
  allowClear = false,
  multiple = false,
  inputClassName = '',
}) => {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const selectedValues = multiple && Array.isArray(value) ? value : [];
  const searchValue = multiple ? query : value;

  const filteredCategories = useMemo(() => {
    const term = searchValue.trim().toLowerCase();
    const uniqueCategories = [...new Set(categories.filter(Boolean))];
    const availableCategories = multiple
      ? uniqueCategories.filter((category) => !selectedValues.includes(category))
      : uniqueCategories;

    if (!term) return availableCategories;
    return availableCategories.filter((category) => category.toLowerCase().includes(term));
  }, [categories, multiple, searchValue, selectedValues]);

  const selectCategory = (category) => {
    if (multiple) {
      onChange([...selectedValues, category]);
      setQuery('');
    } else {
      onChange(category);
    }
    setOpen(false);
  };

  const removeCategory = (category) => {
    onChange(selectedValues.filter((item) => item !== category));
  };

  return (
    <div className="relative">
      {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
      <div className="relative">
        {multiple && selectedValues.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-1.5">
            {selectedValues.map((category) => (
              <span key={category} className="chip">
                {category}
                <button
                  type="button"
                  aria-label={`Remove ${category}`}
                  onClick={() => removeCategory(category)}
                  className="ml-0.5 rounded-full text-blue-700 hover:text-blue-950 cursor-pointer"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        )}
        <input
          type="text"
          value={searchValue}
          onChange={(e) => {
            if (multiple) {
              setQuery(e.target.value);
            } else {
              onChange(e.target.value);
            }
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          placeholder={placeholder}
          role="combobox"
          aria-autocomplete="list"
          aria-controls={listId}
          aria-expanded={open}
          className={`${inputClassName} ${allowClear && (multiple ? selectedValues.length > 0 || query : value) ? 'pr-16' : ''}`}
        />
        {allowClear && (multiple ? selectedValues.length > 0 || query : value) && (
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              if (multiple) {
                onChange([]);
                setQuery('');
              } else {
                onChange('');
              }
              setOpen(false);
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-500 hover:text-gray-900 cursor-pointer"
          >
            Clear
          </button>
        )}
      </div>

      {open && (
        <div
          id={listId}
          role="listbox"
          className="absolute z-30 mt-1 max-h-52 w-full overflow-y-auto rounded-lg border border-gray-200 bg-white py-1 shadow-lg"
        >
          {filteredCategories.length > 0 ? (
            filteredCategories.map((category) => (
              <button
                key={category}
                type="button"
                role="option"
                aria-selected={category === value}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => selectCategory(category)}
                className="block w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
              >
                {category}
              </button>
            ))
          ) : (
            <div className="px-3 py-2 text-sm text-gray-500">No categories found</div>
          )}
        </div>
      )}

      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default CategoryCombobox;
