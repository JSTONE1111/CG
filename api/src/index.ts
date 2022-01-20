import "./aliases";
import "./env";
import { getApp } from "./server";
import { startDatabase } from "./database/";
import { startWeb3Service } from "./service/contracts/web3";

const PORT = process.env.PORT || 8000;
const app = getApp(process.env.API_BASE_URL);

const runApp = () => {
  startDatabase((err) => {
		if (err) {
			return process.exit(1);
		}
    startWeb3Service();
    app.listen(PORT, () => {
      console.log(
        "NODE_ENV:",
        process.env.NODE_ENV,
        "\nCOMMON_GOOD_FACTORY_ADDRESS:",
        process.env.COMMON_GOOD_FACTORY_ADDRESS,
        "\nWEB3_NODE_PROVIDER:",
        process.env.WEB3_NODE_PROVIDER
      );
      console.log(`App listening at http://localhost:${PORT}`);
    });
  });
};

runApp();
