import { http, HttpResponse } from 'msw';

const BASE = '/api';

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
    return HttpResponse.json({
      success: true,
      data: [
        { _id: '1', name: 'Product A', price: 10.99, category: 'Electronics', stock: 5, isActive: true, description: 'Desc A' },
        { _id: '2', name: 'Product B', price: 25.00, category: 'Clothing', stock: 20, isActive: true, description: 'Desc B' },
      ],
      pagination: { total: 2, page, limit: 10, totalPages: 1 },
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
    return HttpResponse.json({ success: true, data: ['Electronics', 'Clothing', 'Books'] });
  }),
];
