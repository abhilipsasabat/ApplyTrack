const mongoose = require('mongoose');
const request = require('supertest');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../app');
const User = require('../models/User');
const Application = require('../models/Application');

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
  await Application.deleteMany({});
});

const register = async (email = 'test@example.com') =>
  request(app).post('/api/auth/register').send({
    name: 'Test User',
    email,
    password: 'StrongPass1',
    confirmPassword: 'StrongPass1',
  });

test('creates, retrieves, updates, searches, and deletes an application', async () => {
  const registration = await register();
  const cookie = registration.headers['set-cookie'];

  const created = await request(app).post('/api/applications')
    .set('Cookie', cookie)
    .send({
      companyName: 'Acme',
      jobRole: 'Software Engineer',
      jobType: 'Internship',
      workMode: 'Remote',
      status: 'Applied',
      applicationDate: '2026-01-10',
    });
  expect(created.status).toBe(201);

  const id = created.body.application._id;
  const retrieved = await request(app).get(`/api/applications/${id}`).set('Cookie', cookie);
  expect(retrieved.status).toBe(200);

  const updated = await request(app).put(`/api/applications/${id}`)
    .set('Cookie', cookie)
    .send({ status: 'Interview Scheduled', interviewNotes: 'Prepare technical questions' });
  expect(updated.status).toBe(200);
  expect(updated.body.application.status).toBe('Interview Scheduled');

  const searched = await request(app).get('/api/applications?search=Acme&status=Interview%20Scheduled&jobType=Internship')
    .set('Cookie', cookie);
  expect(searched.status).toBe(200);
  expect(searched.body.applications).toHaveLength(1);

  const deleted = await request(app).delete(`/api/applications/${id}`).set('Cookie', cookie);
  expect(deleted.status).toBe(200);
});

test('rejects missing required fields and invalid status', async () => {
  const registration = await register();
  const cookie = registration.headers['set-cookie'];

  const missing = await request(app).post('/api/applications').set('Cookie', cookie).send({ companyName: 'Acme' });
  expect(missing.status).toBe(400);

  const invalidStatus = await request(app).post('/api/applications').set('Cookie', cookie).send({
    companyName: 'Acme',
    jobRole: 'Engineer',
    status: 'Unknown',
  });
  expect(invalidStatus.status).toBe(400);
});

test('prevents access to another user application and rejects invalid IDs', async () => {
  const first = await register('first@example.com');
  const second = await register('second@example.com');

  const created = await request(app).post('/api/applications')
    .set('Cookie', first.headers['set-cookie'])
    .send({ companyName: 'Private Co', jobRole: 'Engineer' });
  expect(created.status).toBe(201);

  const crossUser = await request(app).get(`/api/applications/${created.body.application._id}`)
    .set('Cookie', second.headers['set-cookie']);
  expect(crossUser.status).toBe(404);

  const invalid = await request(app).get('/api/applications/not-an-id')
    .set('Cookie', first.headers['set-cookie']);
  expect(invalid.status).toBe(400);
});

test('supports pagination and sorting', async () => {
  const registration = await register();
  const cookie = registration.headers['set-cookie'];

  await request(app).post('/api/applications').set('Cookie', cookie).send({
    companyName: 'Zulu', jobRole: 'Engineer', applicationDate: '2026-02-01',
  });
  await request(app).post('/api/applications').set('Cookie', cookie).send({
    companyName: 'Alpha', jobRole: 'Developer', applicationDate: '2026-01-01',
  });

  const paged = await request(app).get('/api/applications?page=1&limit=1&sort=company')
    .set('Cookie', cookie);
  expect(paged.status).toBe(200);
  expect(paged.body.applications).toHaveLength(1);
  expect(paged.body.applications[0].companyName).toBe('Alpha');
  expect(paged.body.pagination.total).toBe(2);
  expect(paged.body.pagination.pages).toBe(2);
});
