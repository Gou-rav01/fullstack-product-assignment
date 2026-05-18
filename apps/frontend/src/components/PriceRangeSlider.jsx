import React, { useMemo } from 'react';

const PriceRangeSlider = ({ minPrice, maxPrice, onChange }) => {
  const options = useMemo(
    () => [
      { label: 'All price ranges', value: 'all', min: '', max: '' },
      { label: 'Below $100', value: '0-99', min: '0', max: '99' },
      { label: '$100 - $500', value: '100-500', min: '100', max: '500' },
      { label: '$500 - $1000', value: '500-1000', min: '500', max: '1000' },
      { label: '$1000 and above', value: '1000-above', min: '1000', max: '' },
    ],
    []
  );

  const selectedValue =
    minPrice === '' && maxPrice === ''
      ? 'all'
      : minPrice === '1000' && maxPrice === ''
      ? '1000-above'
      : `${minPrice}-${maxPrice}`;

  const handleChange = (event) => {
    const selected = options.find((option) => option.value === event.target.value);
    if (selected) {
      onChange(selected.min, selected.max);
    }
  };

  return (
    <select
      value={selectedValue}
      onChange={handleChange}
      className="form-control filter-control"
      aria-label="Price range"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default PriceRangeSlider;
