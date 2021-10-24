import React, { createContext, useEffect, useState } from "react";
import { CommonGoodAPI } from ".";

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
