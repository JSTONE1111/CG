/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useEffect, useContext } from "react";
import { useSafeContext } from "context/SafeContext";
import { getSafeDetails } from "api/Safe";
import Safe from "@gnosis.pm/safe-core-sdk";
import { JudgeInfo } from "./JudgeInfo";
import { Web3Context } from "../../../web3";

export function ContractDetails() {
    const [safeAdress, setSafeAddress] = useState('');
    const [owners, setOwners] = useState(['']);
    const [threshold, setThreshold] = useState(0);
    const [balance, setBalance] = useState('');
    const [connectedAccount, setConnectedAccount] = useState('');

    const safeContext = useSafeContext();
    const safeSdk = safeContext.state.safe as Safe;

    let { context } = useContext(Web3Context);
    let account = context.account;

    useEffect(() => {
        account && setConnectedAccount(account);
    }, [account]);

    useEffect(() => {
        const get = async () => {
            let safeDetails = await getSafeDetails(safeSdk);
            setSafeAddress(safeDetails.address);
            setOwners(safeDetails.owners);
            setThreshold(safeDetails.threshold);
            setBalance(safeDetails.balanceEtherFormatted);
        }
        get();
    }, [safeSdk]);

    let OwnersList = owners.map((val) => <JudgeInfo key={val.toString()} address={val} />);

    return (
        <div>
            {OwnersList}
        </div>
    );
}