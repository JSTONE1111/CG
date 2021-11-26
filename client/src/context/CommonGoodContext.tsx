import React, { createContext, useCallback, useEffect, useState } from "react";
import { CommonGoodAPI } from "../api";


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

export interface CommonGoodState {
	state: CommonGood,
	useCommonGood: (address: string) => void,
	refresh: () => void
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

const initialState: CommonGoodState = {
	state: initialCommonGood,
	useCommonGood: (address: string) => { },
	refresh: () => { },
};

export const CommonGoodContext = createContext(initialState);

export const CommonGoodContextProvider: React.FC = ({ children }) => {
	const [state, setState] = useState<CommonGood>(initialCommonGood);
	const [address, setAddress] = useState('');

	const fetchCommonGood = useCallback(async (): Promise<void> => {
		if (address) {
			const response = await CommonGoodAPI.get(address);
			setState(response?.data || initialCommonGood);
		}
	}, [address]);

	useEffect(() => {
		fetchCommonGood();
	},[fetchCommonGood]);

	const useCommonGood = (address: string) => {
		setAddress(address);
	};

	const refresh = () => {
		fetchCommonGood();
	};

	const api: CommonGoodState = {
		state,
		useCommonGood,
		refresh
	};

	return <CommonGoodContext.Provider value={api}> {children} </CommonGoodContext.Provider>;
};
