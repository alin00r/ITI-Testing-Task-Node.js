const request = require('supertest');
const app = require('..');

describe('root routes', () => {
  let testAgent = request(app);
  // Test for root route
  it('(GET / ) should respond with todos=[]', async () => {
    let res = await testAgent.get('/');
    expect(res.status).toBe(200);
    expect(res.body.data).toEqual([]);
  });
  // Test for non-existent route
  it('(GET /xx ) should respond not found', async () => {
    let res = await testAgent.get('/xx');
    expect(res.status).toBe(404);
    expect(res.body.message).toMatch(/not found/i);
  });
});
