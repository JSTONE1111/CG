import AppBar from "../../components/AppBar";
import ButtonGroup from "../../components/ButtonGroup";
import Tabs from "../../components/Tabs";

import { ModalContextProvider } from "../../components/Modal";

const CommonGood = (): JSX.Element => {
    return (
        <>
            <ModalContextProvider>
                <AppBar />
            </ModalContextProvider>
            <ButtonGroup />
            <Tabs />
        </>
    );
};

export default CommonGood;
