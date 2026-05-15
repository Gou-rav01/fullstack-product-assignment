import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ProductModal from '../components/ProductModal';

describe('ProductModal', () => {
  it('renders Add Product title when no product provided', () => {
    render(<ProductModal product={null} onClose={vi.fn()} onSubmit={vi.fn()} loading={false} />);
    expect(screen.getByRole('heading', { name: 'Add Product' })).toBeInTheDocument();
  });

  it('renders Edit Product title when product is provided', () => {
    const product = { name: 'Test', price: 10, category: 'Cat', stock: 1, isActive: true };
    render(<ProductModal product={product} onClose={vi.fn()} onSubmit={vi.fn()} loading={false} />);
    expect(screen.getByText('Edit Product')).toBeInTheDocument();
  });

  it('calls onClose when Cancel clicked', () => {
    const onClose = vi.fn();
    render(<ProductModal product={null} onClose={onClose} onSubmit={vi.fn()} loading={false} />);
    fireEvent.click(screen.getByText('Cancel'));
    expect(onClose).toHaveBeenCalled();
  });

  it('shows validation errors on empty submit', () => {
    render(<ProductModal product={null} onClose={vi.fn()} onSubmit={vi.fn()} loading={false} />);
    fireEvent.click(screen.getByRole('button', { name: 'Add Product' }));
    expect(screen.getByText('Name is required')).toBeInTheDocument();
  });

  it('calls onSubmit with parsed data on valid submit', () => {
    const onSubmit = vi.fn();
    render(<ProductModal product={null} onClose={vi.fn()} onSubmit={onSubmit} loading={false} />);
    fireEvent.change(screen.getByPlaceholderText(/e\.g\. Wireless Headphones/i), {
      target: { value: 'My Product' },
    });
    fireEvent.change(screen.getByPlaceholderText('0.00'), { target: { value: '19.99' } });
    fireEvent.change(screen.getByPlaceholderText(/e\.g\. Electronics/i), {
      target: { value: 'Books' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Add Product' }));
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'My Product', price: 19.99, category: 'Books' })
    );
  });

  it('disables submit button when loading', () => {
    render(<ProductModal product={null} onClose={vi.fn()} onSubmit={vi.fn()} loading={true} />);
    expect(screen.getByText('Saving...')).toBeDisabled();
  });
});
