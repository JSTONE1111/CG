dotenv.config();
import dotenv from "dotenv";
import "./aliases";
import { getApp } from "./server";

const PORT = process.env.PORT || 8000;
const app = getApp();

const runApp = () => {
	app.listen(PORT, () => {
		console.log(
			"NODE_ENV:",
			process.env.NODE_ENV,
			"\nCOMMON_GOOD_FACTOR_ADDRESS:",
			process.env.FACTORY_COMMON_GOOD,
			"\nPROVIDER_URL:",
			process.env.PROVIDER,
		);
		console.log(`App listening at http://localhost:${PORT}`);
	});
}

runApp();
