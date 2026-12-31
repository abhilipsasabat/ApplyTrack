const { MongoMemoryServer } = require('mongodb-memory-server');

async function startDatabase() {
  const mongo = await MongoMemoryServer.create({
    instance: { port: 27018, dbName: 'applytrack' },
    binary: { version: '7.0.14' },
  });

  console.log(`ApplyTrack MongoDB running at ${mongo.getUri()}`);

  const stop = async () => {
    await mongo.stop();
    process.exit(0);
  };

  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
}

startDatabase().catch((error) => {
  console.error(`Could not start local MongoDB: ${error.message}`);
  process.exit(1);
});
