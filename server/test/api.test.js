import request from 'supertest';
import app from '../src/app'; // your Express app
import {closePool} from '../src/utils/database';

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

  // describe('GET /api/v1/users', () => {
  //   it('should return a list of users', async () => {
  //     const res = await request(app)
  //       .get('/api/v1/users')
  //       .set('Accept', 'application/json');
  //     expect(res.statusCode).toEqual(200);
  //     expect(res.body).toBeInstanceOf(Array);
  //   });
  // });
});

describe('Test Authentication endpoints', () => {
  let token, userId;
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
});

afterAll(async () => {
  await closePool();
  //  app.close(); // Close the server after all tests are done
});
