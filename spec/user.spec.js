const request = require('supertest');
const { default: mongoose } = require('mongoose');
const app = require('..');
const {
  clearDatabase,
  connectToDatabase,
  closeDatabase,
} = require('../db.connection');
describe('user routes', () => {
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

  it('(GET /user ) should respond with users=[]', async () => {
    let res = await testAgent.get('/user');
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveSize(0);
  });

  it('(POST /user/signup ) should respond with new user', async () => {
    let newUser = {
      name: 'Ali',
      email: 'alymohameedaly@gmail.com',
      password: '147025803690',
    };
    let res = await testAgent.post('/user').send(newUser);
    expect(res.status).toBe(201);
    expect(res.body.data.name).toEqual(newUser.name);
  });

  it('(POST /user/signup ) with (email exists) should respond with status 400', async () => {
    let newUser = {
      name: 'Ali',
      email: 'alymohameedaly@gmail.com',
      password: '147025803690',
    };
    await testAgent.post('/user').send(newUser);

    let res = await testAgent.post('/user').send(newUser);
    expect(res.status).toBe(400);
    expect(res.body.message).toContain('email is already exists');
  });

  it('(POST /user/login ) should respond with token', async () => {
    let User = {
      name: 'Ali',
      email: 'alymohameedaly@gmail.com',
      password: '147025803690',
    };
    await testAgent.post('/user').send(User);

    let res = await testAgent.post('/user/login').send(User);
    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
    expect(res.body.data.split('.')).toHaveSize(3);
  });

  it('(GET /user/id ) should respond with user with id', async () => {
    let newUser = {
      name: 'Ali',
      email: 'alymohameedaly@gmail.com',
      password: '147025803690',
    };
    let res1 = await testAgent.post('/user').send(newUser);
    let id = res1.body.data._id;

    let res = await testAgent.get('/user/' + id);
    expect(res.status).toBe(200);
    expect(res.body.data._id).toBe(id);
  });

  it('(GET /user/id ) with id not exists should respond with user not found', async () => {
    let id = new mongoose.Types.ObjectId();
    let res = await testAgent.get('/user/' + id);
    expect(res.status).toBe(404);
    expect(res.body.message).toContain('no user');
  });
});
