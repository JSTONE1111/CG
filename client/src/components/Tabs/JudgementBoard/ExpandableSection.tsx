import { Fragment, useState } from "react";
import { Tooltip } from "@mui/material";
import { ExpandIcon } from "./images";

import * as SC from "./style";

interface ExpandableSectionProps {
    tooltip: string,
    label: string,
}

export const ExpandableSection: React.FC<ExpandableSectionProps> = ({ tooltip, label, children }) => {
    const [expanded, setExpanded] = useState(false);

    const handleExpandClick = () => {
        setExpanded(!expanded);
    };

    return (
        <Fragment>
            <SC.ExpandButton $expand={expanded} onClick={handleExpandClick} size="small" disableRipple={true} disableFocusRipple={true} >
                <ExpandIcon />
            </SC.ExpandButton>
            <SC.JudgeData>
                <Tooltip title={tooltip} placement="top-start">
                    <SC.JudgeAddress>
                        {label}
                    </SC.JudgeAddress>
                </Tooltip>
                <SC.ExpandDetails in={expanded} unmountOnExit>
                    <SC.AboutText>
                        {children}
                    </SC.AboutText>
                </SC.ExpandDetails>
            </SC.JudgeData>
        </Fragment>
    )
}