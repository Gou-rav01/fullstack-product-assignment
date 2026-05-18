const request = require('supertest');
const app = require('../src/app');

const adminUser = { name: 'Admin', email: 'admin@example.com', password: 'admin123', role: 'user' };
const productPayload = {
  name: 'Test Product',
  description: 'A test product',
  price: 29.99,
  category: 'Electronics',
  stock: 100,
  sku: 'TEST-001',
};

let token;

beforeEach(async () => {
  const reg = await request(app).post('/api/auth/register').send(adminUser);
  token = reg.body.token;
});

describe('Products API', () => {
  describe('POST /api/products', () => {
    it('should create a product when authenticated', async () => {
      const res = await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${token}`)
        .send(productPayload);
      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.name).toBe(productPayload.name);
      expect(res.body.data.price).toBe(productPayload.price);
    });

    it('should reject unauthenticated requests', async () => {
      const res = await request(app).post('/api/products').send(productPayload);
      expect(res.status).toBe(401);
    });

    it('should reject missing required fields', async () => {
      const res = await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${token}`)
        .send({ description: 'No name or price' });
      expect(res.status).toBe(400);
    });

    it('should reject negative price', async () => {
      const res = await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${token}`)
        .send({ ...productPayload, price: -10 });
      expect(res.status).toBe(400);
    });
  });

  describe('GET /api/products', () => {
    beforeEach(async () => {
      await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${token}`)
        .send(productPayload);
    });

    it('should return paginated products', async () => {
      const res = await request(app)
        .get('/api/products')
        .set('Authorization', `Bearer ${token}`);
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
      expect(res.body.pagination).toBeDefined();
      expect(res.body.pagination.total).toBe(1);
    });

    it('should support pagination params', async () => {
      const res = await request(app)
        .get('/api/products?page=1&limit=5')
        .set('Authorization', `Bearer ${token}`);
      expect(res.status).toBe(200);
      expect(res.body.pagination.page).toBe(1);
      expect(res.body.pagination.limit).toBe(5);
    });

    it('should filter by category', async () => {
      const res = await request(app)
        .get('/api/products?category=Electronics')
        .set('Authorization', `Bearer ${token}`);
      expect(res.status).toBe(200);
      expect(res.body.data.length).toBeGreaterThan(0);
    });

    it('should filter by multiple categories', async () => {
      await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${token}`)
        .send({ ...productPayload, name: 'Book Product', sku: 'BOOK-001', category: 'Books' });

      const res = await request(app)
        .get('/api/products?category=Electronics,Books')
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.data).toHaveLength(2);
      expect(res.body.data.map((product) => product.category).sort()).toEqual(['Books', 'Electronics']);
    });

    it('should return empty for non-matching category', async () => {
      const res = await request(app)
        .get('/api/products?category=NonExistentCategory')
        .set('Authorization', `Bearer ${token}`);
      expect(res.status).toBe(200);
      expect(res.body.data.length).toBe(0);
    });
  });

  describe('GET /api/products/:id', () => {
    it('should return a product by ID', async () => {
      const created = await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${token}`)
        .send(productPayload);
      const id = created.body.data._id;

      const res = await request(app)
        .get(`/api/products/${id}`)
        .set('Authorization', `Bearer ${token}`);
      expect(res.status).toBe(200);
      expect(res.body.data._id).toBe(id);
    });

    it('should return 404 for non-existent product', async () => {
      const res = await request(app)
        .get('/api/products/64f0000000000000000000ff')
        .set('Authorization', `Bearer ${token}`);
      expect(res.status).toBe(404);
    });
  });

  describe('PUT /api/products/:id', () => {
    it('should update a product', async () => {
      const created = await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${token}`)
        .send(productPayload);
      const id = created.body.data._id;

      const res = await request(app)
        .put(`/api/products/${id}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ price: 49.99 });
      expect(res.status).toBe(200);
      expect(res.body.data.price).toBe(49.99);
    });

    it('should reject empty update body', async () => {
      const created = await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${token}`)
        .send(productPayload);
      const id = created.body.data._id;

      const res = await request(app)
        .put(`/api/products/${id}`)
        .set('Authorization', `Bearer ${token}`)
        .send({});
      expect(res.status).toBe(400);
    });
  });

  describe('DELETE /api/products/:id', () => {
    it('should delete a product', async () => {
      const created = await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${token}`)
        .send(productPayload);
      const id = created.body.data._id;

      const res = await request(app)
        .delete(`/api/products/${id}`)
        .set('Authorization', `Bearer ${token}`);
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });

    it('should return 404 when deleting non-existent product', async () => {
      const res = await request(app)
        .delete('/api/products/64f0000000000000000000ff')
        .set('Authorization', `Bearer ${token}`);
      expect(res.status).toBe(404);
    });
  });

  describe('GET /api/products/categories', () => {
    it('should return distinct categories', async () => {
      await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${token}`)
        .send(productPayload);
      const res = await request(app)
        .get('/api/products/categories')
        .set('Authorization', `Bearer ${token}`);
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body.data)).toBe(true);
    });
  });
});
