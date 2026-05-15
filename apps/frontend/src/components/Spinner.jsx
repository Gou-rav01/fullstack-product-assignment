import React from 'react';

const Spinner = ({ size = 'md' }) => {
  const s = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' }[size];
  return (
    <div className={`${s} border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin`} />
  );
};

export default Spinner;
