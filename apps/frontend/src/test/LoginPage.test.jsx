import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, beforeAll, afterAll, afterEach } from 'vitest';
import { server } from './mocks/server';
import LoginPage from '../pages/LoginPage';
import { AuthProvider } from '../context/AuthContext';

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

const renderLogin = () =>
  render(
    <AuthProvider>
      <LoginPage />
    </AuthProvider>
  );

describe('LoginPage', () => {
  it('renders sign in form', () => {
    renderLogin();
    expect(screen.getByPlaceholderText(/you@example.com/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Sign In/i })).toBeInTheDocument();
  });

  it('shows error on invalid credentials', async () => {
    renderLogin();
    fireEvent.change(screen.getByPlaceholderText(/you@example.com/i), {
      target: { value: 'wrong@example.com' },
    });
    fireEvent.change(screen.getByPlaceholderText(/Min\. 6 characters/i), {
      target: { value: 'wrongpass' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));
    await waitFor(() => {
      expect(screen.getByText(/Invalid credentials/i)).toBeInTheDocument();
    });
  });

  it('can switch to register mode', () => {
    renderLogin();
    fireEvent.click(screen.getByText(/Register/i));
    expect(screen.getByPlaceholderText(/John Doe/i)).toBeInTheDocument();
    expect(screen.getByText(/Create Account/i)).toBeInTheDocument();
  });

  it('shows loading state during submission', async () => {
    renderLogin();
    fireEvent.change(screen.getByPlaceholderText(/you@example.com/i), {
      target: { value: 'test@example.com' },
    });
    fireEvent.change(screen.getByPlaceholderText(/Min\. 6 characters/i), {
      target: { value: 'password123' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));
    expect(screen.getByText(/Please wait/i)).toBeInTheDocument();
  });
});
