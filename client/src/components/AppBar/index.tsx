import { Web3Provider } from "@ethersproject/providers";
import Button from "@mui/material/Button";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { useWeb3React } from "@web3-react/core";
import React from "react";
import { connectorsByName } from "../../web3";
import { ReactComponent as ShareIcon } from "./share.svg";

const AppBar = (props: any) => {
	const context = useWeb3React<Web3Provider>();

	const connectToWalletHandler = () => {
		if (context.active) {
			context.deactivate()
		} else {
			context.activate(connectorsByName["Injected"]);
		}
	}

	return (
		<div
			style={{
				backgroundColor: "#001A2F",
				minHeight: "16rem",
			}}>
			<Toolbar>
				<div
					style={{
						display: "grid",
						gridTemplateColumns: "1fr 1fr",
						width: "100%",
						gridGap: "2rem",
					}}>
					<div
						style={{
							display: "grid",
							gridColumn: "1",
							gridTemplateColumns: "1fr 1fr",
						}}>
						<div
							style={{
								justifySelf: "start",
								cursor: "pointer",
							}}>
							<Typography
								variant="h6"
								component="div"
								style={{ color: "#00BACF" }}>
								COMMONGOOD
							</Typography>
						</div>
						<div
							style={{
								justifySelf: "end",
								color: "white",
								alignSelf: "center",
								cursor: "pointer",
							}}>
							<Typography variant="subtitle1" component="div">
								INITIATE CG
							</Typography>
						</div>
					</div>
					<div
						style={{
							display: "grid",
							gridColumn: "2",
							color: "white",
							gridTemplateColumns: "1fr 1fr",
						}}>
						<div
							style={{
								alignSelf: "center",
								justifySelf: "start",
								cursor: "pointer",
							}}>
							<Typography variant="subtitle1" component="div">
								HOW IT WORKS
							</Typography>
						</div>
						<div style={{ justifySelf: "end" }}>
							<Button variant="contained" onClick={connectToWalletHandler}>
								{context.active ? "CONNECTED" : "Connect Your Wallet"}
							</Button>
						</div>
					</div>
				</div>
			</Toolbar>
			<Toolbar>
				<div
					style={{
						display: "grid",
						paddingTop: "36px",
						padding: "24px",
						gridGap: "1.2em",
						width: "100%",
						gridTemplateColumns: "0.7fr 0.3fr",
					}}>
					<div>
						<Typography
							variant="h4"
							component="div"
							style={{ color: "#00BACF" }}>
							Connect Dhoker Jhara(India) To Running Water
						</Typography>
						<Typography variant="h6" component="div"
							style={{ color: "#00BACF" }}>
							Initiator: Satoshi Nakamoto
						</Typography>
						<Typography variant="h6" component="div"
							style={{ color: "white" }}>
							Raising Stage: 10000/20000 USDT
						</Typography>
					</div>
					<div
						style={{
							alignSelf: "center",
							display: "grid",
							gridGap: "1.2em",

							gridTemplateColumns: "1fr 1fr",
						}}>
						<div style={{color: "white"}}>
							<ShareIcon /> Share
						</div>
						<div style={{color: "white"}}>
							<ShareIcon /> <span>Subscribe</span>
						</div>
						<div
							style={{
								gridColumn: "1/3",
								justifySelf: "center",
							}}>
							<Button variant="contained">
								Signup As Executor
							</Button>
						</div>
						<div
							style={{
								gridColumn: "1/3",
								justifySelf: "center",
							}}>
							<Button variant="contained">
								Pledge To This Project
							</Button>
						</div>
					</div>
				</div>
			</Toolbar>
		</div>
	);
}

export default AppBar;