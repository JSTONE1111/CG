/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useEffect, useContext } from "react";
import { getSafeDetails } from "api/Safe";
import Safe from "@gnosis.pm/safe-core-sdk";
import { JudgeInfo } from "./JudgeInfo";
import { Web3Context } from "../../../web3";
import * as SC from "./style";

export const SafeDetails: React.VFC<{ safe: Safe }> = ({ safe }) => {
    const [safeAdress, setSafeAddress] = useState('');
    const [owners, setOwners] = useState(['']);
    const [threshold, setThreshold] = useState(0);
    const [balance, setBalance] = useState('');
    const [connectedAccount, setConnectedAccount] = useState('');


    let { context } = useContext(Web3Context);
    let account = context.account;

    useEffect(() => {
        account && setConnectedAccount(account);
    }, [account]);

    useEffect(() => {
        const get = async () => {
            let safeDetails = await getSafeDetails(safe);
            setSafeAddress(safeDetails.address);
            setOwners(safeDetails.owners);
            setThreshold(safeDetails.threshold);
            setBalance(safeDetails.balanceEtherFormatted);
        }
        get();
    }, [safe]);

    let OwnersList = owners.map((val) => <JudgeInfo key={val.toString()} address={val} />);

    return (
        <SC.SafeDetailsWrapper>
            {OwnersList}
        </SC.SafeDetailsWrapper>
    );
}