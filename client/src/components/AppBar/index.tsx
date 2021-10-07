import { Web3Provider } from "@ethersproject/providers";
import {Button, Typography, Link} from "@mui/material";
import { useWeb3React } from "@web3-react/core";
import { useContext } from "react";
import { useParams } from "react-router";
import { APIContext } from "../../api";
import { Web3Context } from "../../web3";
import { ReactComponent as ShareIcon } from "./share.svg";
import { ReactComponent as Logo } from "./logo.svg";
import * as SC from "./style";

const Header = () => {
	const context = useWeb3React<Web3Provider>();
	const { connectToMetaMask } = useContext(Web3Context);
	const buttonText = context.active ? "Disconnect" : "Connect Your Wallet";

	return (
		<SC.HeaderToolbar>
			<SC.HeaderLogoWrapper>
				<Logo />
			</SC.HeaderLogoWrapper>

			<SC.HeaderNavWrapper>
				<Link href="#" classes={{root: 'body-1'}} underline="hover">
					Initiate CG
				</Link>
				<Link href="#" classes={{root: 'body-1'}} underline="hover">
					How it works
				</Link>
			</SC.HeaderNavWrapper>

			<SC.HeaderWalletButtonWrapper>
				<SC.Button variant="contained" onClick={connectToMetaMask}>
					{buttonText}
				</SC.Button>
			</SC.HeaderWalletButtonWrapper>
		</SC.HeaderToolbar>
	);
};

const SubHeader = () => {
	const { id } = useParams<{id: string}>();
	const { useCommonGood } = useContext(APIContext);
	const { title, initiator, raised, totalPledge } = useCommonGood(id);

	return (
		<SC.SubHeaderToolbar>
			<SC.SubHeaderLeftSideWrapper>
				<Typography
					component="h1"
					classes={{ root: "title-1" }}
					style={{ color: "#00BACF", marginBottom: "1rem" }}>
					{title}
				</Typography>
				<SC.InitiatorWrapper>
					<Typography
						component="span"
						classes={{ root: "body-1" }}
						style={{ color: "#ffffff" }}>
						{"Initiator: "}
					</Typography>
					<Typography
						component="span"
						classes={{ root: "body-1" }}
						style={{ color: "#7786FF" }}>
						{initiator}
					</Typography>
				</SC.InitiatorWrapper>
				<SC.RaisingStageWrapper>
					<SC.RaisingStage
						component="span"
						classes={{ root: "small", verticalAlign: 'middle' }}>
						{"Raising Stage"}
					</SC.RaisingStage>
					<Typography
						component="span"
						classes={{ root: "medium" }}
						style={{ color: "#FFCECA", verticalAlign: 'middle' }}>
						{raised}
					</Typography>
					<Typography
						component="span"
						classes={{ root: "medium" }}
						style={{ color: "#FFCECA", verticalAlign: 'middle' }}>
						{` / ${totalPledge} USDT`}
					</Typography>
				</SC.RaisingStageWrapper>
			</SC.SubHeaderLeftSideWrapper>
			<SC.SubHeaderRightSideWrapper>
				<SC.SubHeaderShareIconWrapper>
					<ShareIcon /> Share
				</SC.SubHeaderShareIconWrapper>
				<SC.SubHeaderSubscribeIconWrapper>
					<ShareIcon /> <span>Subscribe</span>
				</SC.SubHeaderSubscribeIconWrapper>
				<SC.SubHeaderPledgeToThisProjectWrapper>
					<Button style={{ width: "215px" }} variant="contained">
						Pledge To This Project
					</Button>
				</SC.SubHeaderPledgeToThisProjectWrapper>
				<SC.SubHeaderJoinWrapper>
					<Button style={{ width: "215px" }} variant="contained">Join The Community</Button>
				</SC.SubHeaderJoinWrapper>
			</SC.SubHeaderRightSideWrapper>
		</SC.SubHeaderToolbar>
	);
};

const AppBar = () => {
	return (
		<SC.AppBarWrapper>
			<Header />
			<SubHeader />
		</SC.AppBarWrapper>
	);
};

export default AppBar;
