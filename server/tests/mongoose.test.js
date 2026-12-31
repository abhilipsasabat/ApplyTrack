const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

jest.setTimeout(60000);

test('Mongoose connects to MongoMemoryServer', async () => {
  const mongo = await MongoMemoryServer.create({ binary: { version: '7.0.14' } });
  await mongoose.connect(mongo.getUri());
  expect(await mongoose.connection.db.admin().ping()).toEqual({ ok: 1 });
  await mongoose.disconnect();
  await mongo.stop();
});
