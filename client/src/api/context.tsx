import React, { createContext, useContext, useEffect, useState } from "react";
import { CommonGoodAPI } from ".";
import { Web3Context } from "../web3";

type CommonGood =any; 

interface APIState {
	useCommonGood: (address: string) => CommonGood;
}

const initialCommonGood: CommonGood = {
	title: "",
	initiator: "",
	raised: 0,
	totalPledge: 0,
};

const initialAPIState: APIState = {
	useCommonGood: (address: string) => initialCommonGood,
};

export const APIContext = createContext(initialAPIState);

export const APIContextProvider = ({
	children,
}: {
	children: React.ReactElement;
}) => {
	const Web3Data = useContext(Web3Context);
	console.log("Web3Data", Web3Data);

	React.useEffect(() => {}, []);

	const useCommonGood = (address: string) => {
		const [commonGood, setCommonGood] =
			useState<CommonGood>(initialCommonGood);

		useEffect(() => {
			const fetchCommonGood = async (): Promise<void> => {
				const response = await CommonGoodAPI.get(address);
        console.log(" ~ fetchCommonGood ~ response", response?.data)
				setCommonGood(response?.data || initialCommonGood);
			};
			fetchCommonGood();
		}, [address]);

    console.log("🚀 ~ file: context.tsx ~ line 36 ~ useCommonGood ~ commonGood", commonGood)
		return commonGood;
	};

	const api: APIState = {
		useCommonGood,
	};

	return <APIContext.Provider value={api}> {children} </APIContext.Provider>;
};
