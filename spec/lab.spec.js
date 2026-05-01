const supertest = require('supertest');
const app = require('../index');
const {
  connectToDatabase,
  closeDatabase,
  clearDatabase,
} = require('../db.connection');

const request = supertest(app);

/**
 * Lab Tests - Day 2 Unit Testing
 * In this lab, we will write unit tests for three APIs:
 * 1. GET /user/search?name= (getUserByName)
 * 2. GET /todo/user (getUserTodos)
 * 3. PUT /todo/:id (updateTitleTodoById)
 * We will cover various test cases for each API, including successful responses and error scenarios.
 */
describe('Lab Tests / Day 2 Unit Testing', () => {
  let token;
  let todoId;
  const testUser = {
    name: 'Ali',
    email: 'alymohameedaly@gmail.com',
    password: '123456',
  };

  //connect DB
  beforeAll(async () => {
    await connectToDatabase();
    await clearDatabase();

    await request.post('/user').send(testUser);

    // Login to get token
    const loginRes = await request
      .post('/user/login')
      .send({ email: testUser.email, password: testUser.password });

    token = loginRes.body.data;

    // Create a todo for the logged-in user
    const todoRes = await request
      .post('/todo')
      .set('authorization', token)
      .send({ title: 'Buy groceries' });

    todoId = todoRes.body.data._id;
  });

  afterAll(async () => {
    await closeDatabase();
  });

  /**
   * Test cases for API 2: GET /todo/user (getUserTodos)
   * 1. Should return todos for the logged-in user when token is valid.
   * 2. Should return 401 when no token is provided.
   */
  describe('API 2: GET /todo/user (getUserTodos)', () => {
    it('should return todos for the logged-in user when token is valid', async () => {
      const res = await request.get('/todo/user').set('authorization', token);

      expect(res.status).toBe(200);
      expect(res.body.data).toBeDefined();
      expect(Array.isArray(res.body.data)).toBeTrue();
      expect(res.body.data.length).toBeGreaterThan(0);
    });

    it('should return 401 when no token is provided', async () => {
      const res = await request.get('/todo/user');

      expect(res.status).toBe(401);
    });
  });

  /**
   * Test cases for API 1: GET /user/search?name=
   * 1. Should return the user when searched by a valid name.
   * 2. Should return 404 when searching by a name that does not exist.
   */
  describe('API 1: GET /user/search?name= (getUserByName)', () => {
    it('should return the user when searched by a valid name', async () => {
      const res = await request.get('/user/search').query({ name: 'Ali' });

      expect(res.status).toBe(200);
      expect(res.body.data).toBeDefined();
      expect(res.body.data.name).toBe('Ali');
    });

    it('should return 404 when searching by a name that does not exist', async () => {
      const res = await request.get('/user/search').query({ name: 'NotExist' });

      expect(res.status).toBe(404);
      expect(res.body.message).toContain('There is no user with name');
    });
  });

  /**
   * Test cases for API 3: PUT /todo/:id (updateTitleTodoById)
   * 1. Should update the todo title successfully when given a valid id and title.
   * 2. Should return 401 when no token is provided.
   * 3. Should return 400 when title is missing from the request body.
   */
  describe('API 3: PUT /todo/:id (updateTitleTodoById)', () => {
    it('should update the todo title successfully when given a valid id and title', async () => {
      const newTitle = 'Updated title';
      const res = await request
        .put(`/todo/${todoId}`)
        .set('authorization', token)
        .send({ title: newTitle });

      expect(res.status).toBe(200);
      expect(res.body.data).toBeDefined();
      expect(res.body.data.title).toBe(newTitle);
    });

    it('should return 401 when no token is provided', async () => {
      const res = await request
        .put(`/todo/${todoId}`)
        .send({ title: 'No auth title' });

      expect(res.status).toBe(401);
    });

    it('should return 400 when title is missing from the request body', async () => {
      const res = await request
        .put(`/todo/${todoId}`)
        .set('authorization', token)
        .send({});

      expect(res.status).toBe(400);
      expect(res.body.message).toContain('must provide title and id');
    });
  });
});
