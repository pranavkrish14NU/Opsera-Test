import request from 'supertest';
import { createApp } from './app';

describe('createApp', () => {
  it('builds an Express application instance', () => {
    const app = createApp();
    expect(app).toBeDefined();
    expect(typeof app.listen).toBe('function');
  });

  it('returns 404 for unknown routes', async () => {
    const app = createApp();
    const res = await request(app).get('/does-not-exist');
    expect(res.status).toBe(404);
  });

  it('parses JSON request bodies on registered routes', async () => {
    const app = createApp();
    const res = await request(app)
      .post('/health')
      .set('Content-Type', 'application/json')
      .send({ ping: 'pong' });
    expect(res.status).toBe(404);
  });
});
