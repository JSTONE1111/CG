import { Web3Provider } from "@ethersproject/providers";
import { useWeb3React } from "@web3-react/core";
import moment from 'moment';
import { useContext } from "react";
import { useParams } from "react-router";
import { APIContext } from "../../api";
import { pledge } from "../../api/commonGood";
import { Web3Context } from "../../web3";
import { ModalContext } from "../Modal";
import { PledgeModal } from "../Modal/views"
import { AlertIcon, Logo, QuestionIcon, ShareIcon } from "./images";
import * as SC from "./style";

const Header = () => {
	const context = useWeb3React<Web3Provider>();
	const { connectToMetaMask } = useContext(Web3Context);
	const buttonText = context.active ? "Disconnect" : "Connect Your Wallet";

	return (
		<SC.HeaderToolbar>
			<SC.HeaderLogoWrapper to="/">
				<Logo />
			</SC.HeaderLogoWrapper>

			<SC.HeaderNavWrapper>
				<SC.NavItem href="#">Initiate CG</SC.NavItem>
				<SC.NavItem href="#">How it works</SC.NavItem>
			</SC.HeaderNavWrapper>

			<SC.HeaderButton variant="contained" onClick={connectToMetaMask}>
				{buttonText}
			</SC.HeaderButton>
		</SC.HeaderToolbar>
	);
};

const SubHeader = () => {
	const { id } = useParams<{ id: string }>();
	const { useCommonGood } = useContext(APIContext);
	const { initialiser, metadata, minPledge, totalPledge } = useCommonGood(id);
	const { handleOpen } = useContext(ModalContext);

	console.log('moment', moment);

	return (
		<SC.SubHeaderToolbar>
			<SC.SubHeaderLeftSideWrapper>
				<SC.Title>{metadata?.title}</SC.Title>
				<SC.InitiatorWrapper>
					<SC.InitiatorKey>Initiator</SC.InitiatorKey>
					<QuestionIcon />
					<SC.InitiatorValue>{initialiser}</SC.InitiatorValue>
				</SC.InitiatorWrapper>
				<SC.RaisingStageWrapper>
					<SC.RaisingStageKey>Raising Stage</SC.RaisingStageKey>
					<QuestionIcon />
					{/* <SC.RaisingStageValue medium>{totalPledge}</SC.RaisingStageValue> */}
					<SC.RaisingStageValue>{`${totalPledge}/${minPledge} USDT`}</SC.RaisingStageValue>
				</SC.RaisingStageWrapper>
			</SC.SubHeaderLeftSideWrapper>

			<SC.SubHeaderRightSideWrapper>
				<SC.IconButtonsWrapper>
					<SC.IconButton disableRipple startIcon={<ShareIcon />}>Share</SC.IconButton>
					<SC.IconButton disableRipple startIcon={<AlertIcon />}>Subscribe</SC.IconButton>
				</SC.IconButtonsWrapper>
				<SC.PledgeButton variant="contained" onClick={handleOpen}>Pledge To This Project</SC.PledgeButton>
				<SC.JoinButton variant="outlined">Join The Community</SC.JoinButton>
			</SC.SubHeaderRightSideWrapper>
			<PledgeModal />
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
