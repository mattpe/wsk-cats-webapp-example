/**
 * Some examples of integration tests for the API endpoints using Jest and Supertest.
 */
import request from 'supertest';
import app from '../src/app'; // your Express app (without starting the server)
import {closePool} from '../src/utils/database';

// Hook to run after all tests are done
afterAll(async () => {
  await closePool(); // shutdown the database connection pool
});

// Global variables to store token and userId for use in multiple tests
let token, userId;

describe('Test User endpoints', () => {
  describe('POST /api/v1/users', () => {
    it('should create a new user', async () => {
      const newUser = {
        name: 'Test User',
        username: 'testuser',
        email: 'testuser@example.com',
        password: 'password123',
      };
      const res = await request(app)
        .post('/api/v1/users')
        .send(newUser)
        .set('Accept', 'application/json');
      // TODO: add all relevant assertions here
      expect(res.statusCode).toEqual(201);
      expect(res.body).toHaveProperty('message');
      expect(res.body.user_id).toBeDefined();
    });
  });
});

describe('Test Authentication endpoints', () => {
  describe('POST /api/v1/auth/login', () => {
    it('should login a user and return a token', async () => {
      const user = {
        username: 'testuser',
        password: 'password123',
      };
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send(user)
        .set('Accept', 'application/json');
      // TODO: add all relevant assertions here
      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('user');
      expect(res.body.token).toBeDefined();
      token = res.body.token;
    });
  });
  describe('GET /api/v1/auth/me', () => {
    it('should return user info based on auth token', async () => {
      const res = await request(app)
        .get('/api/v1/auth/me')
        .set('Authorization', `Bearer ${token}`)
        .set('Accept', 'application/json');
      // TODO: add all relevant assertions here
      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('user');
      expect(res.body.user.user_id).toBeDefined();
      userId = res.body.user.user_id; // Store the created user's ID for later tests
      console.log('Created user ID:', userId); // Log the created user ID
    });
  });
});

describe('Test Cats endpoints', () => {
  let createdCatId;
  describe('POST /api/v1/cats', () => {
    it('should post a cat image file', async () => {
      const res = await request(app)
        .post('/api/v1/cats')
        .set('Authorization', `Bearer ${token}`)
        .set('Accept', 'application/json')
        .field('cat_name', 'Test Cat')
        .field('weight', String(5))
        .field('birthdate', '2020-01-02')
        .field('description', 'Some Description')
        .attach('image', import.meta.dirname + '/test-cat.png');
      //.attach('image', path.resolve(__dirname, '../../images/dish.jpg'));
      expect(res.statusCode).toEqual(201);
      expect(res.body).toHaveProperty('message');
      expect(res.body.cat_id).toBeDefined();
      createdCatId = res.body.cat_id; // Store the created cat's ID for later tests
    });
  });
  describe('GET /api/v1/cats', () => {
    it('should return a list of cats', async () => {
      const res = await request(app)
        .get('/api/v1/cats')
        .set('Accept', 'application/json');
      expect(res.statusCode).toEqual(200);
      expect(res.body).toBeInstanceOf(Array);
    });
  });
  describe('DELETE /api/v1/cats/:id', () => {
    it('should delete the cat', async () => {
      const res = await request(app)
        .delete('/api/v1/cats/' + createdCatId)
        .set('Authorization', `Bearer ${token}`)
        .set('Accept', 'application/json');
      expect(res.statusCode).toEqual(200);
    });
  });
});

// Finally, test the DELETE endpoint to clean up the created user
describe('DELETE /api/v1/users/:id', () => {
  it('should delete the user', async () => {
    const res = await request(app)
      .delete('/api/v1/users/' + userId)
      .set('Authorization', `Bearer ${token}`)
      .set('Accept', 'application/json');
    expect(res.statusCode).toEqual(200);
  });
});
