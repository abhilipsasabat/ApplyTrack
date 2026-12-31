const mongoose = require('mongoose');
const request = require('supertest');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../app');
const User = require('../models/User');

let mongo;
jest.setTimeout(60000);

beforeAll(async () => {
  process.env.JWT_SECRET = 'test-secret-with-enough-length';
  mongo = await MongoMemoryServer.create({ binary: { version: '7.0.14' } });
  await mongoose.connect(mongo.getUri());
}, 60000);

afterAll(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

beforeEach(async () => {
  await User.deleteMany({});
});

test('registers a user and stores a hashed password', async () => {
  const response = await request(app).post('/api/auth/register').send({
    name: 'Test User',
    email: 'TEST@example.com',
    password: 'StrongPass1',
    confirmPassword: 'StrongPass1',
  });

  expect(response.status).toBe(201);
  expect(response.body.user.email).toBe('test@example.com');
  expect(response.headers['set-cookie'][0]).toContain('applytrack_token');

  const storedUser = await User.findOne({ email: 'test@example.com' }).select('+password');
  expect(storedUser.password).not.toBe('StrongPass1');
});

test('rejects invalid, duplicate, and missing registration data', async () => {
  await request(app).post('/api/auth/register').send({
    name: 'Test User',
    email: 'test@example.com',
    password: 'StrongPass1',
    confirmPassword: 'StrongPass1',
  });

  const duplicate = await request(app).post('/api/auth/register').send({
    name: 'Other User',
    email: 'test@example.com',
    password: 'StrongPass1',
    confirmPassword: 'StrongPass1',
  });
  expect(duplicate.status).toBe(409);

  const missingEmail = await request(app).post('/api/auth/register').send({
    name: 'Test User',
    password: 'StrongPass1',
    confirmPassword: 'StrongPass1',
  });
  expect(missingEmail.status).toBe(400);

  const weakPassword = await request(app).post('/api/auth/register').send({
    name: 'Test User',
    email: 'weak@example.com',
    password: 'weak',
    confirmPassword: 'weak',
  });
  expect(weakPassword.status).toBe(400);
});

test('logs in with correct credentials and rejects incorrect credentials', async () => {
  await request(app).post('/api/auth/register').send({
    name: 'Test User',
    email: 'test@example.com',
    password: 'StrongPass1',
    confirmPassword: 'StrongPass1',
  });

  const success = await request(app).post('/api/auth/login').send({
    email: 'test@example.com',
    password: 'StrongPass1',
  });
  expect(success.status).toBe(200);

  const failure = await request(app).post('/api/auth/login').send({
    email: 'test@example.com',
    password: 'WrongPass1',
  });
  expect(failure.status).toBe(401);
});

test('protects me and supports logout', async () => {
  const unauthenticated = await request(app).get('/api/auth/me');
  expect(unauthenticated.status).toBe(401);

  const registration = await request(app).post('/api/auth/register').send({
    name: 'Test User',
    email: 'test@example.com',
    password: 'StrongPass1',
    confirmPassword: 'StrongPass1',
  });
  const cookie = registration.headers['set-cookie'];

  const authenticated = await request(app).get('/api/auth/me').set('Cookie', cookie);
  expect(authenticated.status).toBe(200);

  const logout = await request(app).post('/api/auth/logout').set('Cookie', cookie);
  expect(logout.status).toBe(200);
});
