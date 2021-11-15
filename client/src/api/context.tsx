import React, { createContext, useEffect, useState } from "react";
import { CommonGoodAPI } from ".";


// TODO: Share with server side!

export interface UserInfo {
    address: string,
    info: string
}
export interface CGMetadata {
	title: string;
    description: string;
    objectives: string;
    judgeInfo?: UserInfo[];
    projectChannel?: string;
    createdAt?: number; // date
};
export interface CGContractData {
    status: string,
    judge: string,
    processDueTime: number,         // Unix time
    minPledge: number,
    minPledgeDueTime: number,       // Unix time
    totalPledge: number,
    initialiser: string
};

export declare type CGGetResponse = CGContractData & { metadata: CGMetadata };


type CommonGood = CGGetResponse; 

interface APIState {
	useCommonGood: (address: string) => CommonGood;
}

const initialCommonGood: CommonGood = {
	
	status: "",
    judge: "",
    processDueTime: 0,
    minPledge: 0,
    minPledgeDueTime: 0,
    totalPledge: 0,
    initialiser: "",
	metadata: { 
		title: "",
		description: "",
		objectives: ""
	}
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
	const useCommonGood = (address: string) => {
		const [commonGood, setCommonGood] =
			useState<CommonGood>(initialCommonGood);

		useEffect(() => {
			const fetchCommonGood = async (): Promise<void> => {
				const response = await CommonGoodAPI.get(address);
				setCommonGood(response?.data || initialCommonGood);
			};
			fetchCommonGood();
		}, [address]);

		return commonGood;
	};

	const api: APIState = {
		useCommonGood,
	};

	return <APIContext.Provider value={api}> {children} </APIContext.Provider>;
};
