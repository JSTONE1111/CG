import styled from "styled-components";
import {ButtonGroup as MuiButtonGroup} from "@mui/material";

export const ButtonGroupWrapper = styled.div`
  max-width: 1280px;
  margin: 0 auto 5rem;
  position: relative;
  // position: relative;
  // background-position: bottom;
  // background-color: #001A2F;
  // padding: 1.5rem 0;
  // z-index: 1;
  //
  // &:before {
  //   content: '';
  //   position: absolute;
  //   top: 0;
  //   right: 0;
  //   bottom: 0;
  //   left: 0;
  //   background: rgb(0 26 47 / 90%);
  //   z-index: -1;
  // }
`

export const ButtonGroup = styled(MuiButtonGroup)`
  && {
    width: 100%;
    padding: 0 !important;
    background: #FFFFFF;
    border: 1px solid #E6E6E6;
    box-sizing: border-box;
    border-radius: 12px; 
    position: absolute;
    transform: translateY(-50%);
    z-index: 1;
    
    > button {
        border: none;
        &:not(:first-of-type)  {
          border-left: 1px solid #E5E5E5;
        }
    }
  }
  // position: relative;
  // background-position: bottom;
  // background-color: #001A2F;
  // padding: 1.5rem 0;
  // z-index: 1;
  //
  // &:before {
  //   content: '';
  //   position: absolute;
  //   top: 0;
  //   right: 0;
  //   bottom: 0;
  //   left: 0;
  //   background: rgb(0 26 47 / 90%);
  //   z-index: -1;
  // }
`