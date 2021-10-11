import { Web3Provider } from "@ethersproject/providers";
import Button from "@mui/material/Button";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { useWeb3React } from "@web3-react/core";
import { useContext } from "react";
import { useParams } from "react-router";
import { APIContext } from "../../api";
import { Web3Context } from "../../web3";
import { ReactComponent as ShareIcon } from "./share.svg";
import * as SC from "./style";

const Header = () => {
	const context = useWeb3React<Web3Provider>();
	const { connectToMetaMask } = useContext(Web3Context);
	const buttonText = context.active ? "Disconnect" : "Connect Your Wallet";

	return (
		<Toolbar>
			<SC.HeaderWrapper>
				<SC.HeaderLeftSideWrapper>
					<SC.HeaderLogoWrapper>
						<Typography
							variant="h6"
							component="div"
							style={{ color: "#00BACF" }}>
							COMMONGOOD
						</Typography>
					</SC.HeaderLogoWrapper>
					<SC.HeaderInitiateCommonGoodWrapper>
						<Typography variant="subtitle1" component="div">
							INITIATE CG
						</Typography>
					</SC.HeaderInitiateCommonGoodWrapper>
				</SC.HeaderLeftSideWrapper>
				<SC.HeaderRightSideWrapper>
					<SC.HeaderHowItWorksWrapper>
						<Typography variant="subtitle1" component="div">
							HOW IT WORKS
						</Typography>
					</SC.HeaderHowItWorksWrapper>
					<SC.HeaderWalletButtonWrapper>
						<Button variant="contained" onClick={connectToMetaMask}>
							{buttonText}
						</Button>
					</SC.HeaderWalletButtonWrapper>
				</SC.HeaderRightSideWrapper>
			</SC.HeaderWrapper>
		</Toolbar>
	);
};

const SubHeader = () => {
	const { id } = useParams<{id: string}>();
	const { useCommonGood } = useContext(APIContext);
	const { metadata, initialiser, minPledge, totalPledge } = useCommonGood(id);
	const title = metadata?.title

	return (
		<Toolbar>
			<SC.SubHeaderTitleWrapper>
				<SC.SubHeaderLeftSideWrapper>
					<Typography
						variant="h4"
						component="div"
						style={{ color: "#00BACF" }}>
						{title}
					</Typography>
					<Typography
						variant="h6"
						component="div"
						style={{ color: "#00BACF" }}>
						{`Initiator: ${initialiser}`}
					</Typography>
					<Typography
						variant="h6"
						component="div"
						style={{ color: "white" }}>
						{`Raising Stage: ${totalPledge}/${minPledge} USDT`}
					</Typography>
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
			</SC.SubHeaderTitleWrapper>
		</Toolbar>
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
