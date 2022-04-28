import mongoose from 'mongoose';

let db: mongoose.Connection;
let connectionCount = 0;

// mongoose.connect('mongodb://username:password@host:port/database?options...', {useNewUrlParser: true});
// cb(callback) input will be executed after database started
export const startDatabase = (
  cb: (err: Error | null, data?: null) => void
): void => {
  const databaseURL = process.env
    .MONGO_URL!.replace('MONGO_USER', process.env.MONGO_USER!)
    .replace('MONGO_PASSWORD', process.env.MONGO_PASSWORD!);
  if (!databaseURL) {
    console.log('Databse URL is not set. Aborting.');

    return;
  }
  console.log(`Connecting to databse ${databaseURL}`);
  mongoose.set('useCreateIndex', true);
  mongoose.connect(databaseURL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  db = mongoose.connection;
  db.on('err', (error) => {
    console.log(`Error running MongoDB: ${error}`);
    cb(error);
  });
  db.once('open', () => {
    console.log('Started mongodb');
    connectionCount++;
    cb(null);
  });
};

export const startDatabaseAsync = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    startDatabase((err) => {
      if (err) {
        return reject(err);
      }
      return resolve();
    });
  });
};

export const stopDatabase = (): void => {
  connectionCount = Math.max(0, connectionCount - 1);
  if (db && connectionCount === 0) {
    db.close();
  }
};
