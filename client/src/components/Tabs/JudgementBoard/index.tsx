import { APIContext } from "api";
import { useContext } from "react";
import { useParams } from "react-router";
import * as SC from "./style";

export const JudgementBoardPanel = () => {
	const { id } = useParams<{ id: string }>();
	const { useCommonGood } = useContext(APIContext);
	const { judge } = useCommonGood(id);

	return (
		<SC.JudgementBoardPanelWrapper>
            <SC.JBSection>
                <SC.JBSectionTitle>Open Cases</SC.JBSectionTitle>
                <SC.JBSectionContent>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra sit elementum vulputate quam nec urna. Semper egestas pellentesque enim sit eros, risus viverra lorem integer. porttitor integer. Habitasse purus morbi cras sapien ullamcorper dolor et, ornare ipsum.
                </SC.JBSectionContent>
            </SC.JBSection>
            <SC.JBSection>
                <SC.JBSectionTitle>Closed Cases</SC.JBSectionTitle>
                <SC.JBSectionContent>
                </SC.JBSectionContent>
            </SC.JBSection>
            <SC.JBSection>
                <SC.JBSectionTitle>Project Judges</SC.JBSectionTitle>
                <SC.JBSectionContent>
                {judge}
                </SC.JBSectionContent>
            </SC.JBSection>
            <SC.JBSeparator />
            <SC.JBSection>
                <SC.JBSectionTitle>How Judgement Works</SC.JBSectionTitle>
                <SC.JBSectionContent>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra sit elementum vulputate quam nec urna. Semper egestas pellentesque enim sit eros, risus viverra lorem integer. Sit ipsum, at aenean massa arcu auctor consequat porttitor integer. Habitasse purus morbi cras sapien ullamcorper dolor et, ornare ipsum.
				Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra sit elementum vulputate quam nec urna. Semper egestas pellentesque enim sit eros, risus viverra lorem integer. Sit ipsum, at aenean massa arcu auctor consequat porttitor integer. Habitasse purus morbi cras sapien ullamcorper dolor et, ornare ipsum.
                </SC.JBSectionContent>
            </SC.JBSection>
		</SC.JudgementBoardPanelWrapper>
	)
}
