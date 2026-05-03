import request from 'supertest';
import app from '../app.js';

describe('GET /api/test', () => {
  it('should return 200 with status ok', async () => {
    const res = await request(app).get('/api/test');

    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject({
      status: 'ok',
      message: expect.stringContaining('CodeArena'),
    });
    expect(res.body).toHaveProperty('timestamp');
  });
});
