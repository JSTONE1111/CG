import { formatAddress } from "utils";
import { ExpandableSection } from "./ExpandableSection";
import * as SC from "./style"


interface JudgeInfoProps{
    address : string
}

export const JudgeInfo : React.VFC<JudgeInfoProps>  = ({address}) => {
    return (address) ? (
        <SC.JudgeInfoWrapper>
            <ExpandableSection tooltip={address} label={formatAddress(address)}>
                <SC.AboutLabel>About the judge:</SC.AboutLabel>
                <SC.AboutText>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra sit elementum vulputate quam nec urna. Semper egestas pellentesque enim sit eros, risus viverra lorem integer. Sit ipsum, at aenean massa arcu auctor consequat porttitor integer. Habitasse purus morbi cras sapien ullamcorper dolor et, ornare ipsum.
                </SC.AboutText>
            </ExpandableSection>
            <SC.VerifiedStatus>
                Verified
            </SC.VerifiedStatus>
        </SC.JudgeInfoWrapper>
    ) : null;
}
