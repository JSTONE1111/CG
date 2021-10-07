import styled from "styled-components";
import {Button as MuiButton, Toolbar} from "@mui/material";
import Typography from "@mui/material/Typography";

/**AppBar Styles */

export const AppBarWrapper = styled.div`
	background-color: #001A2F;
    padding: 1.5rem 0;
`


/**Header Styles */

export const HeaderToolbar = styled(Toolbar)`
  && {
    max-width: 1280px;
    margin: 0 auto 5rem;
    min-height: 0;
  }
`
export const HeaderLogoWrapper = styled.div`
	justify-self: start;
	cursor: pointer;
`

export const HeaderHowItWorksWrapper = styled.div`
	justify-self: start;
	align-self: center;
	cursor: pointer;
`

export const HeaderWalletButtonWrapper = styled.div`
	justify-self: end;
`

export const HeaderNavWrapper = styled.div`
    flex-grow: 1;
    text-align: center;
  
    a {
      color: white;
      margin-right: .75rem;
      margin-left: .75rem;
    }
`

export const Button = styled(MuiButton)`
  && {
    font-family: 'Avenir', sans-serif;
    font-size: 1rem;
    font-weight: 400;
    line-height: 28px;
    background-color: white;
    color: #000000;
    text-transform: inherit;
    border-radius: 8px;
    &:hover {
      background-color: white;
    }
  }
`

export const RaisingStage = styled(Typography)`
  && {
    color: #B8BFFF;
    border: 1px solid;
    border-radius: 7px;
    padding: 0.19rem 0.6rem;
    margin-right: 0.7rem;
  }
`

export const InitiatorWrapper = styled.div`
  margin-bottom: 0.8rem;
`
export const RaisingStageWrapper = styled.div``



/** SubHeader Styles (Project Info) */

export const SubHeaderToolbar = styled(Toolbar)`
  && {
    justify-content: space-between;
    max-width: 1280px;
    margin: 0 auto 5rem;
    min-height: 0;
  }
`

export const SubHeaderTitleWrapper = styled.div`
	display: grid;
	padding-top: 2em;
	grid-gap: 1.2em;
	width: 100%;
	grid-template-columns: 0.7fr 0.3fr;
`

export const SubHeaderLeftSideWrapper = styled.div`
   flex: 0 0 57%;
   padding-left: 2.9rem;
`

export const SubHeaderRightSideWrapper = styled.div`
`

export const SubHeaderShareIconWrapper = styled.div`
	justify-self: end;
	color: white;
	grid-row: 1;
  grid-column: 2;
`

export const SubHeaderSubscribeIconWrapper = styled.div`
	justify-self: end;
	color: white;
	grid-row: 1;
  grid-column: 3;
`

export const SubHeaderPledgeToThisProjectWrapper = styled.div`
	justify-self: end;
  grid-column: 1/4;
	grid-row: 2;
`

export const SubHeaderJoinWrapper = styled.div`
  grid-column: 1/4;
	justify-self: end;
	grid-row: 3;
`