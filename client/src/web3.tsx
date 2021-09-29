//@ts-nocheck
import { Web3Provider } from "@ethersproject/providers";
import {
	UnsupportedChainIdError
} from "@web3-react/core";
import {
	NoEthereumProviderError,
	UserRejectedRequestError as UserRejectedRequestErrorInjected
} from "@web3-react/injected-connector";
import {
	injected
} from "./connectors";

enum ConnectorNames {
	Injected = "Injected",
}

export const connectorsByName: { [connectorName in ConnectorNames]: any } = {
	[ConnectorNames.Injected]: injected,
};

function getErrorMessage(error: Error) {
	if (error instanceof NoEthereumProviderError) {
		return "No Ethereum browser extension detected, install MetaMask on desktop or visit from a dApp browser on mobile.";
	} else if (error instanceof UnsupportedChainIdError) {
		return "You're connected to an unsupported network.";
	} else if (
		error instanceof UserRejectedRequestErrorInjected
	) {
		return "Please authorize this website to access your Ethereum account.";
	} else {
		console.error(error);
		return "An unknown error occurred. Check the console for more details.";
	}
}

export function getLibrary(provider: any): Web3Provider {
	const library = new Web3Provider(provider);
	library.pollingInterval = 12000;
	return library;
}

// function App() {
// 	const context = useWeb3React<Web3Provider>();
// 	const {
// 		connector,
// 		activate,
// 		error,
// 	} = context;

// 	// handle logic to recognize the connector currently being activated
// 	const [activatingConnector, setActivatingConnector] = React.useState<any>();
// 	React.useEffect(() => {
// 		if (activatingConnector && activatingConnector === connector) {
// 			setActivatingConnector(undefined);
// 		}
// 	}, [activatingConnector, connector]);

// 	// handle logic to eagerly connect to the injected ethereum provider, if it exists and has granted access already
// 	const triedEager = useEagerConnect();

// 	// handle logic to connect in reaction to certain events on the injected ethereum provider, if it exists
// 	useInactiveListener(!triedEager || !!activatingConnector);

// 	return (
// 		<>
// 			<Header />
// 						<button
// 							style={{
// 								height: "3rem",
// 								borderRadius: "1rem",
// 								borderColor: activating
// 									? "orange"
// 									: connected
// 									? "green"
// 									: "unset",
// 								cursor: disabled ? "unset" : "pointer",
// 								position: "relative",
// 							}}
// 							disabled={disabled}
// 							key={name}
// 							onClick={() => {
// 								setActivatingConnector(currentConnector);
// 								//@ts-ignore
// 								activate(connectorsByName[name]);
// 							}}>
// 							<div
// 								style={{
// 									position: "absolute",
// 									top: "0",
// 									left: "0",
// 									height: "100%",
// 									display: "flex",
// 									alignItems: "center",
// 									color: "black",
// 									margin: "0 0 0 1rem",
// 								}}>
// 								{/* {activating && (
// 									<Spinner
// 										color={"black"}
// 										style={{
// 											height: "25%",
// 											marginLeft: "-1rem",
// 										}}
// 									/>
// 								)} */}
// 								{connected && (
// 									<span role="img" aria-label="check">
// 										✅
// 									</span>
// 								)}
// 							</div>
// 							{name}
// 						</button>
// 		</>
// 	);
// }
// 		// const currentConnector: any = connectorsByName[name];
// 		// 			const activating = currentConnector === activatingConnector;
// 		// 			const connected = currentConnector === connector;
// 		// 			const disabled =
// 		// 				!triedEager ||
// 		// 				!!activatingConnector ||
// 		// 				connected ||
// 		// 				!!error;