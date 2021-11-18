import mongoose from 'mongoose';

// mongoose.connect('mongodb://username:password@host:port/database?options...', {useNewUrlParser: true});
// cb(callback) input will be executed after database started
const startDatabase = (cb: () => void): void => {
	const databaseURL = process.env.MONGO_URL.replace("MONGO_USER", process.env.MONGO_USER).replace("MONGO_PASSWORD", process.env.MONGO_PASSWORD);
	if (!databaseURL) {
		console.log("Databse URL is not set. Aborting.");

		return;
	}
	console.log(`Connecting to databse ${databaseURL}`);
	mongoose.set('useCreateIndex', true);
	mongoose.connect(databaseURL, { useNewUrlParser: true, useUnifiedTopology: true });
	const db = mongoose.connection;
	db.on('err', (error: unknown) => {
		console.log(`Error running MongoDB: ${error}`);
	});
	db.once('open', () => {
		console.log('Started mongodb');
		cb();
	});
};

export default startDatabase;