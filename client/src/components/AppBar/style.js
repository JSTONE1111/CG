import styled from "styled-components";

/**AppBar Styles */

export const AppBarWrapper = styled.div`
	background-color: #001A2F;
	min-height: 16rem;
`

/**Header Styles */

export const HeaderWrapper = styled.div`
	display: grid;
	grid-template-columns: 1fr 1fr;
	width: 100%;
	grid-gap: 2rem;
`;

export const HeaderLogoWrapper = styled.div`
	justify-self: start;
	cursor: pointer;
`

export const HeaderHowItWorksWrapper = styled.div`
	justify-self: start;
	align-self: center;
	cursor: pointer;
`

export const HeaderInitiateCommonGoodWrapper = styled.div`
	justify-self: end;
	color: white;
	align-self: center;
	cursor: pointer;
`

export const HeaderWalletButtonWrapper = styled.div`
	justify-self: end;
`

export const HeaderLeftSideWrapper = styled.div`
	display: grid;
	grid-template-columns: 1fr 1fr;
	grid-column: 1;
`

export const HeaderRightSideWrapper = styled.div`
	display: grid;
	grid-template-columns: 1fr 1fr;
	grid-column: 2;
	color: white;
`


/** SubHeader Styles (Project Info) */ 

export const SubHeaderTitleWrapper = styled.div`
	display: grid;
	padding: 24px;
	padding-top: 36px;
	grid-gap: 1.2em;
	width: 100%;
	grid-template-columns: 0.7fr 0.3fr;
`

export const SubHeaderLeftSideWrapper = styled.div`
`

export const SubHeaderRightSideWrapper = styled.div`
	display: grid;
	grid-gap: 1.2e;
	grid-template-columns: 1fr 1fr;
	align-self: center;
`

export const SubHeaderShareIconWrapper = styled.div`
	color: white;
`

export const SubHeaderSubscribeIconWrapper = styled.div`
	color: white;
`

export const SubHeaderPledgeToThisProjectWrapper = styled.div`
	grid-column: 1/3;
	justify-self: center;
`

export const SubHeaderJoinWrapper = styled.div`
	grid-column: 1/3;
	justify-self: center;
`