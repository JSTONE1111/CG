import styled from "styled-components";
import { Button as MuiButton, Link, Toolbar, Modal, TextField } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import HeaderBackground from "./images/header-background.png";

/**AppBar Styles */

export const AppBarWrapper = styled.div`
  position: relative;
  background-image: url(${HeaderBackground});
  background-position: bottom;
  background-color: #001A2F;
  padding: 1.5rem 0;
  z-index: 1;

  &:before {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background: rgb(0 26 47 / 90%);
    z-index: -1;
  }
`

/**Header Styles */

export const HeaderToolbar = styled(Toolbar)`
  && {
    max-width: 1280px;
    margin: 0 auto 5rem;
    min-height: 0;
  }
`

export const HeaderLogoWrapper = styled(RouterLink)``

export const HeaderHowItWorksWrapper = styled.div`
  justify-self: start;
  align-self: center;
  cursor: pointer;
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
export const NavItem = styled(Link)`
  font-family: 'Avenir', sans-serif !important;
  font-size: 1rem !important;
  font-weight: 400 !important;
  line-height: 28px !important;
`

export const HeaderButton = styled(MuiButton)`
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

export const RaisingStageKey = styled.span`
  color: #B8BFFF;
  border: 1px solid;
  border-radius: 7px;
  padding: 0 0.6rem;
  margin-right: 0.7rem;
  font-family: 'Avenir', sans-serif;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 20px;
`

export const RaisingStageValue = styled.span`
  font-family: 'Avenir', sans-serif;
  font-size: 0.875rem;
  line-height: 20px;
  font-weight: ${(props) => (props.medium ? '500' : '400')};
  color: #FFCECA;
  margin-left: .7rem;
`

export const InitiatorWrapper = styled.div`
  margin-bottom: 0.8rem;
  display: flex;
  align-items: center;
`

export const InitiatorKey = styled.div`
  display: flex;
  align-items: center;
  font-family: 'Avenir', sans-serif;
  font-size: 1rem;
  font-weight: 400;
  line-height: 28px;
  color: #ffffff;
  margin-right: .3rem;
`

export const InitiatorValue = styled.span`
  font-family: 'Avenir', sans-serif;
  font-size: 1rem;
  font-weight: 400;
  line-height: 28px;
  color: #7786FF;
  margin-left: .7rem;
`

export const RaisingStageWrapper = styled.div`
  display: flex;
  align-items: center;
`


/** SubHeader Styles (Project Info) */


export const Title = styled.h1`
  font-family: 'Avenir', sans-serif;
  font-size: 3rem;
  font-weight: 700;
  line-height: 50px;
  color: #00BACF;
  margin-bottom: 1rem;
`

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
  flex: 0 0 15rem;
`

export const IconButtonsWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 1.5rem;
`

export const IconButton = styled(MuiButton)`
  && {
    padding: 0;
    background-color: transparent;
    text-transform: inherit;
    font-family: 'Avenir', sans-serif;
    font-size: 1rem;
    font-weight: 400;
    line-height: 28px;
    color: #ffffff;
    margin: 0 1rem;

    > span {
      margin-left: 0;
    }

    &:hover {
      background-color: transparent;
    }

    &:focus {
      outline: 1px dotted;
    }
  }
`

export const PledgeButton = styled(MuiButton)`
  && {
    width: 100%;
    height: 48px;
    border-radius: 8px;
    background-color: #FFCECA;
    color: #001A2F;
    font-family: 'Avenir', sans-serif;
    font-size: 1rem;
    font-weight: 500;
    text-transform: inherit;
    margin-bottom: 1rem;
  
    &:hover {
      background-color: #FFCECA;
      color: #001A2F;
    }
  }
`
export const JoinButton = styled(MuiButton)`
  && {
    width: 100%;
    height: 48px;
    border-radius: 8px;
    color: #ffffff;
    border-color: #ffffff;
    font-family: 'Avenir', sans-serif;
    font-size: 1rem;
    font-weight: 500;
    text-transform: inherit;
    margin-bottom: 1rem;

    &:hover {
      border-color: #ffffff;
    }
  }
`

export const PledgeModal = styled(Modal)`
&& {
  position: absolute;
  width: 83%;
  height: 56%;
  left: 10%;
  top: 14%;

}
`
export const ModalContent = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row wrap;
  border-radius: 24px;

  > * {
    flex: 1 100%
  }

`
export const ModalLeftPanel = styled.div`
&& {
  flex: 3;
  background: #F8FAFB;
  border-top-left-radius: 24px;
  border-bottom-left-radius: 24px;
}
`
export const ModalSeparator = styled.div`
&& {
  flex: 0;
  border: 1px solid #E5E5E5;
  transform: rotate(-180deg);
}
`
export const ModalRightPanel = styled.div`
&& {
  flex: 2;
  background: #FFFFFF;
  border-top-right-radius: 24px;
  border-bottom-right-radius: 24px;
}  
`
export const ModalGutter = styled.div`
&& {
  padding: 3rem;
}  
`
export const PledgeFrame = styled.div`
&& {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0px;
}  
`
export const PledgeHeader = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
`
export const PledgeKey = styled.h2`
  margin-left: 0.5rem;
  font-family: 'Avenir', sans-serif;
  font-style: normal;
  font-weight: bold;
  font-size: 1.8rem;
  line-height: 1.8rem;
  color: #001A2F;
`
export const PledgeAmountFrame = styled.div`
&& {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0px;
}  
`
export const AmountLabelWrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-top: 2rem;
  height: 1.5rem;

`
export const AmountLabel = styled.p`
  margin-right: 0.5rem;
  margin-top: 0;
  
  font-family: 'Avenir', sans-serif;
  font-style: normal;
  font-weight: normal;

  font-size: 1rem;
  line-height: 1.5rem;
  color: #001A2F;
`
export const PledgeAmount = styled(TextField)`
&& {
  height: 2rem;
}
`
export const PledgeComment = styled(TextField)`
&& {
  margin-top: 2rem;
  width: 80%;
}
`
export const ModalPledgeButton = styled(MuiButton)`
  && {
    margin-top: 1.5rem;

    height: 3rem;
    border-radius: 8px;
    background: #00BACF;

    color: #001A2F;
    font-family: 'Avenir', sans-serif;
    font-size: 1rem;
    font-weight: 500;
    text-transform: inherit;
  
    &:hover {
      background-color: #00BACF;
      color: #001A2F;
    }
  }
`
export const ModalMetaTitle = styled.h2`
  font-family: 'Avenir', sans-serif;
  font-style: normal;
  font-weight: bold;
  font-size: 1.8rem;
  line-height: 1.8rem;
  color: #00BACF;
`
export const ModalMetaSubTitle = styled.h3`
  margin-top: 1.5rem;
  margin-bottom: 1.5rem;
  font-family: 'Avenir', sans-serif;
  font-style: normal;
  font-weight: 600;
  font-size: 1.1rem;
  line-height: 1.75rem;
  color: #001A2F;
`
export const ModalMetaText = styled.p`
  font-family: 'Avenir', sans-serif;
  font-style: normal;
  font-weight: normal;
  font-size: 1rem;
  line-height: 1.5rem;
  color: #001A2F;
`
