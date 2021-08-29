import dotenv from "dotenv";
import "./aliases";
// import startDatabase from "./database";
import { getApp } from "./server";
dotenv.config();

const PORT = process.env.PORT || 3000;
const app = getApp();

const runApp = () => {
	app.listen(PORT, () => {
		console.log(
			"NODE_ENV:",
			process.env.NODE_ENV,
			"\nSINGLE_CG_ADDRESS:",
			"\nMULTI_CG_ADDRESS:",
		);
		console.log(`App listening at http://localhost:${PORT}`);
	});
}

runApp();

// export const startServerWithDatabase = (): void => {
// 	startDatabase(runApp);
// };

// startServerWithDatabase();
