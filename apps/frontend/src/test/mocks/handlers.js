import { http, HttpResponse } from 'msw';
import { DEMO_CATEGORIES, DEMO_PRODUCTS } from '../../constants';

const BASE = '/api';

const paginate = (items, page, limit) => {
  const start = (page - 1) * limit;
  return items.slice(start, start + limit);
};

const matchesCategory = (product, categoryParam) => {
  if (!categoryParam) return true;
  const selectedCategories = categoryParam.split(',').map((category) => category.trim().toLowerCase());
  return selectedCategories.includes(product.category.toLowerCase());
};

export const handlers = [
  http.post(`${BASE}/auth/login`, async ({ request }) => {
    const { email, password } = await request.json();
    if (email === 'test@example.com' && password === 'password123') {
      return HttpResponse.json({
        success: true,
        token: 'mock-token',
        user: { id: '1', name: 'Test User', email, role: 'user' },
      });
    }
    return HttpResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 });
  }),

  http.post(`${BASE}/auth/register`, async ({ request }) => {
    const body = await request.json();
    return HttpResponse.json({
      success: true,
      token: 'mock-token',
      user: { id: '1', name: body.name, email: body.email, role: 'user' },
    }, { status: 201 });
  }),

  http.get(`${BASE}/auth/me`, () => {
    return HttpResponse.json({
      success: true,
      user: { id: '1', name: 'Test User', email: 'test@example.com', role: 'user' },
    });
  }),

  http.get(`${BASE}/products`, ({ request }) => {
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = parseInt(url.searchParams.get('limit') || '10');
    const search = (url.searchParams.get('search') || '').toLowerCase();
    const category = url.searchParams.get('category');
    const products = DEMO_PRODUCTS.filter((product) => {
      const searchable = `${product.name} ${product.description} ${product.category}`.toLowerCase();
      return searchable.includes(search) && matchesCategory(product, category);
    });

    return HttpResponse.json({
      success: true,
      data: paginate(products, page, limit),
      pagination: { total: products.length, page, limit, totalPages: Math.ceil(products.length / limit) },
    });
  }),

  http.post(`${BASE}/products`, async ({ request }) => {
    const body = await request.json();
    return HttpResponse.json({
      success: true,
      data: { _id: '3', ...body, createdAt: new Date().toISOString() },
    }, { status: 201 });
  }),

  http.put(`${BASE}/products/:id`, async ({ params, request }) => {
    const body = await request.json();
    return HttpResponse.json({
      success: true,
      data: { _id: params.id, ...body },
    });
  }),

  http.delete(`${BASE}/products/:id`, () => {
    return HttpResponse.json({ success: true, message: 'Product deleted successfully.' });
  }),

  http.get(`${BASE}/products/categories`, () => {
    return HttpResponse.json({ success: true, data: DEMO_CATEGORIES });
  }),
];
