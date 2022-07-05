import {
  Box,
  Button as MuiButton,
  Link,
  Toolbar,
  Typography,
} from '@mui/material';
import styled from 'styled-components';
import { styled as muiStyled } from '@mui/material/styles';
import HeaderBackground from './images/header-background.png';
import LinearProgress, {
  linearProgressClasses,
} from '@mui/material/LinearProgress';

/**AppBar Styles */

export const AppBarWrapper = styled.div`
  position: relative;
  background-image: url(${HeaderBackground.src});
  background-position: bottom;
  background-color: #001a2f;
  z-index: 1;
  padding-bottom: 5rem;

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
`;

/**Header Styles */

export const HeaderToolbar = styled(Toolbar)`
  && {
    max-width: 1280px;
    margin: 0 auto 5rem;
    min-height: 0;
  }
`;

export const HeaderHowItWorksWrapper = styled.div`
  justify-self: start;
  align-self: center;
  cursor: pointer;
`;

export const HeaderNavWrapper = styled.div`
  flex-grow: 1;
  text-align: center;

  a {
    color: white;
    margin-right: 0.75rem;
    margin-left: 0.75rem;
  }
`;
export const NavItem = muiStyled(Link)`
  && {
    font-family: 'Avenir', sans-serif;
    font-size: 1rem;
    font-weight: 400;
    line-height: 28px;
  }
`;

export const HeaderButton = muiStyled(MuiButton)`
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
`;

export const RaisingStageKey = styled.span`
  color: #b8bfff;
  border: 1px solid;
  border-radius: 7px;
  padding: 0 0.6rem;
  margin-right: 0.7rem;
  font-family: 'Avenir', sans-serif;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 20px;
`;

export const RaisingStageProgress = muiStyled(LinearProgress)(() => ({
  height: 8,
  borderRadius: 300,
  width: '100%',
  maxWidth: 300,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: '#314454',
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundColor: '#ffceca',
  },
}));

export const RaisingStageValue = styled.span<{ medium: boolean }>`
  font-family: var(--font-family-avenir_next_lt_pro-medium);
  font-weight: 500;
  color: var(--pink);
  font-size: var(--font-size-xs);
  letter-spacing: 0;
  line-height: 20px;
  white-space: nowrap;
  margin-left: 0.7rem;
`;

export const RaisingStageWrapper = styled.div`
  display: flex;
  align-items: center;
`;

/** SubHeader Styles (Project Info) */

export const SubHeaderWrapper = muiStyled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  [theme.breakpoints.up('lg')]: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing(12),
  },
}));

export const Title = muiStyled(Typography)(({ theme }) => ({
  lineHeight: 1.04,
  fontSize: theme.typography.pxToRem(28),
  marginBottom: theme.spacing(4),
  fontWeight: 'bold',
  fontStyle: 'normal',
  textAlign: 'left',
  color: theme.palette.primary.main,
  [theme.breakpoints.up('lg')]: {
    fontSize: theme.typography.pxToRem(48),
    marginBottom: 0,
  },
}));

export const SubHeaderLeftSideWrapper = muiStyled(Box)(({ theme }) => ({
  flex: 1,
  [theme.breakpoints.up('lg')]: {
    width: '0',
    paddingLeft: '2.125rem',
    paddingRight: '1rem',
  },
}));

export const SubHeaderRightSideWrapper = muiStyled(Box)(({ theme }) => ({
  flex: '0 0 15rem',
}));

export const IconButtonsWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 1.5rem;
`;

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
`;

export const PledgeButton = styled(MuiButton)`
  && {
    width: 100%;
    height: 48px;
    border-radius: 8px;
    background-color: #ffceca;
    color: #001a2f;
    font-family: 'Avenir', sans-serif;
    font-size: 1rem;
    font-weight: 500;
    text-transform: inherit;
    margin-bottom: 1rem;

    &:hover {
      background-color: #ffceca;
      color: #001a2f;
    }
    &:disabled {
      background-color: #ffceca;
    }
  }
`;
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
    &:hover {
      border-color: #ffffff;
    }
  }
`;

interface ConnectButtonProps {
  readonly notOnNetwork: boolean;
  readonly connected: boolean;
}

export const ConnectButton = muiStyled(MuiButton, {
  shouldForwardProp: (prop) => prop !== 'notOnNetwork' && prop !== 'connected',
})<ConnectButtonProps>`
  && {
    font-family: 'AvenirNextLTPro', sans-serif;
    font-size: 1rem;
    font-weight: 400;
    line-height: 28px;
    background-color: ${(props) => (props.notOnNetwork ? '#eb5757' : 'white')};
    color: ${(props) =>
      props.connected ? '#2f80ed' : props.notOnNetwork ? 'white' : '#000000'};
    text-transform: inherit;
    border-radius: 8px;
    &:hover {
      background-color: ${(props) =>
        props.notOnNetwork ? '#eb5757' : 'white'};
    }
  }
`;
