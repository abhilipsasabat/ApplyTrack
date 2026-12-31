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

const register = () => request(app).post('/api/auth/register').send({
  name: 'Dashboard User',
  email: 'dashboard@example.com',
  password: 'StrongPass1',
  confirmPassword: 'StrongPass1',
});

test('dashboard and monthly activity return real database values', async () => {
  const registration = await register();
  const cookie = registration.headers['set-cookie'];
  const userId = registration.body.user.id;

  await Application.create([
    { userId, companyName: 'One', jobRole: 'Engineer', status: 'Applied', applicationDate: new Date() },
    { userId, companyName: 'Two', jobRole: 'Engineer', status: 'Selected', applicationDate: new Date() },
    { userId, companyName: 'Three', jobRole: 'Engineer', status: 'Rejected', applicationDate: new Date() },
  ]);

  const stats = await request(app).get('/api/dashboard/stats').set('Cookie', cookie);
  expect(stats.status).toBe(200);
  expect(stats.body.stats.total).toBe(3);
  expect(stats.body.stats.applied).toBe(1);
  expect(stats.body.stats.offers).toBe(1);
  expect(stats.body.stats.rejected).toBe(1);

  const activity = await request(app).get('/api/dashboard/monthly-activity').set('Cookie', cookie);
  expect(activity.status).toBe(200);
  expect(activity.body.activity[0].count).toBe(3);

  const recent = await request(app).get('/api/dashboard/recent-applications').set('Cookie', cookie);
  expect(recent.status).toBe(200);
  expect(recent.body.applications).toHaveLength(3);
});

test('upcoming interviews are returned and interview notes can be updated', async () => {
  const registration = await register();
  const cookie = registration.headers['set-cookie'];
  const userId = registration.body.user.id;
  const future = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  const interview = await Application.create({
    userId,
    companyName: 'Future Co',
    jobRole: 'Developer',
    status: 'Interview Scheduled',
    interviewDate: future,
  });

  const listed = await request(app).get('/api/interviews').set('Cookie', cookie);
  expect(listed.status).toBe(200);
  expect(listed.body.upcoming).toHaveLength(1);

  const updated = await request(app).put(`/api/interviews/${interview._id}`)
    .set('Cookie', cookie)
    .send({ interviewNotes: 'Ask about team structure' });
  expect(updated.status).toBe(200);
  expect(updated.body.interview.interviewNotes).toBe('Ask about team structure');
});
