const request = require('supertest');
const app = require('..');
const {
  clearDatabase,
  connectToDatabase,
  closeDatabase,
} = require('../db.connection');

describe('todo routes', () => {
  let testAgent = request(app);

  beforeAll(async () => {
    await connectToDatabase();
  });

  afterEach(async () => {
    await clearDatabase();
  });
  afterAll(async () => {
    await closeDatabase();
  });

  it('(GET /todo ) should respond with todos=[]', async () => {
    let res = await testAgent.get('/todo');
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveSize(0);
  });

  it('(POST /todo) without auth: should respond with please login first', async () => {
    let res = await testAgent.post('/todo').send({ title: 'Test Todo' });
    expect(res.status).toBe(401);
    expect(res.body.message).toContain('please login first');
  });

  it('(POST /todo) should respond with new todo', async () => {
    let newUser = {
      name: 'Ali',
      email: 'alymohameedaly@gmail.com',
      password: '147025803690',
    };
    await testAgent.post('/user').send(newUser);

    let res1 = await testAgent.post('/user/login').send(newUser);
    let token = res1.body.data;

    let res = await testAgent
      .post('/todo')
      .send({ title: 'Do Tasks' })
      .set({ authorization: token });
    expect(res.status).toBe(201);
    expect(res.body.data.title).toBe('Do Tasks');
  });

  it('(GET /todo/user) should respond with user todos', async () => {
    let newUser = {
      name: 'Ali',
      email: 'alymohameedaly@gmail.com',
      password: '147025803690',
    };
    await testAgent.post('/user').send(newUser);
    let res1 = await testAgent.post('/user/login').send(newUser);
    let token = res1.body.data;
    await testAgent
      .post('/todo')
      .send({ title: 'Do Tasks' })
      .set({ authorization: token });
    let res = await testAgent.get('/todo/user').set({ authorization: token });
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveSize(1);
  });
});
