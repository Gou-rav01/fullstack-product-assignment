import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ProductCard from '../components/ProductCard';

const product = {
  _id: '1',
  name: 'Test Headphones',
  description: 'Great sound quality',
  price: 49.99,
  category: 'Electronics',
  stock: 10,
  isActive: true,
  imageUrl: '',
};

describe('ProductCard', () => {
  it('renders product details', () => {
    render(<ProductCard product={product} onEdit={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText('Test Headphones')).toBeInTheDocument();
    expect(screen.getByText('Electronics')).toBeInTheDocument();
    expect(screen.getByText('$49.99')).toBeInTheDocument();
    expect(screen.getByText(/Stock: 10/i)).toBeInTheDocument();
    expect(screen.getByText('Active')).toBeInTheDocument();
  });

  it('shows placeholder when no imageUrl', () => {
    render(<ProductCard product={product} onEdit={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText('📦')).toBeInTheDocument();
  });

  it('calls onEdit with product when Edit clicked', () => {
    const onEdit = vi.fn();
    render(<ProductCard product={product} onEdit={onEdit} onDelete={vi.fn()} />);
    fireEvent.click(screen.getByText('Edit'));
    expect(onEdit).toHaveBeenCalledWith(product);
  });

  it('calls onDelete with product when Delete clicked', () => {
    const onDelete = vi.fn();
    render(<ProductCard product={product} onEdit={vi.fn()} onDelete={onDelete} />);
    fireEvent.click(screen.getByText('Delete'));
    expect(onDelete).toHaveBeenCalledWith(product);
  });

  it('shows Inactive badge for inactive product', () => {
    render(
      <ProductCard product={{ ...product, isActive: false }} onEdit={vi.fn()} onDelete={vi.fn()} />
    );
    expect(screen.getByText('Inactive')).toBeInTheDocument();
  });
});
