import { useState } from "react";
import { Tooltip } from "@mui/material";
import { ExpandIcon } from "./images";

import * as SC from "./style"


interface JudgeInfoProps{
    address : string
}

const formatAddress = (address: string) => {
    if (address)
        return address.substr(0, 6) + '...' + address.substr(address.length - 4, address.length);
    return "";
}

export const JudgeInfo : React.FC<JudgeInfoProps>  = ({address}) => {
    const [expanded, setExpanded] = useState(false);

    const handleExpandClick = () => {
        setExpanded(!expanded);
    };

    return (address) ? (
        <SC.JudgeInfoWrapper>
            <SC.ExpandButton $expand={expanded} onClick={handleExpandClick} size="small" disableRipple={true} disableFocusRipple={true} >
                <ExpandIcon />
            </SC.ExpandButton>
            <SC.JudgeData>
                <Tooltip title={address} placement="top-start">
                    <SC.JudgeAddress>
                        {formatAddress(address)}
                    </SC.JudgeAddress>
                </Tooltip>
                <SC.ExpandDetails in={expanded} unmountOnExit>
                    <SC.AboutLabel>About the judge:</SC.AboutLabel>
                    <SC.AboutText>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra sit elementum vulputate quam nec urna. Semper egestas pellentesque enim sit eros, risus viverra lorem integer. Sit ipsum, at aenean massa arcu auctor consequat porttitor integer. Habitasse purus morbi cras sapien ullamcorper dolor et, ornare ipsum.
                    </SC.AboutText>
                </SC.ExpandDetails>
            </SC.JudgeData>
            <SC.VerifiedStatus>
                Verified
            </SC.VerifiedStatus>
        </SC.JudgeInfoWrapper>

    ) : null;
}
