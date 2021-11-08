import React, { createContext, useEffect, useState } from "react";
import { CommonGoodAPI } from "api";

// TODO: share this with server code?

export enum CGCaseType {
    JUDGE_SUCCESS = "verdict",
    ABORT = "abort"
};

export enum CGCaseStatus {
    OPEN = "open",
    ACCEPTED = "accepted",
    REJECTED = "rejected"
};
export interface CGJudgement {
    id?: string,
    judgeAddress: string,
    caseType: CGCaseType,
    contractAddress: string,
    status?: CGCaseStatus,
    createdAt?: number
}

type InitialState = CGJudgement[]

interface APIState {
	useJudgements: (address: string) => InitialState;
    newJudgement: (newcase: CGJudgement) => Promise<CGJudgement>;
}

const initialCommonGood: InitialState = [];

const initialAPIState: APIState = {
	useJudgements: () => initialCommonGood,
    newJudgement: () => Promise.reject()
};

export const JudgementContext = createContext(initialAPIState);

export const JudgementProvider = ({ children }: {
    children: React.ReactElement;
}) => {

   
    const [judgements, setJudgements] = useState<CGJudgement[]>([])

    const fetchJudgements = async (address: string): Promise<void> => {
        const response = await CommonGoodAPI.getJudgements(address);
        setJudgements(response?.data || initialCommonGood);
    };

	const useJudgements = (address: string) => {
		useEffect(() => {
			fetchJudgements(address);
		}, [address]);

		return judgements;
	};

    const newJudgement = async (judgement: CGJudgement) => {
        const response = await CommonGoodAPI.newJudgement(judgement);
        if (response?.data) {
            const newCase : CGJudgement= response.data;
            setJudgements(old => [...old, newCase])
            return newCase;
        } else {
            throw new Error() // todo
        }
    };

    const api: APIState = {
        useJudgements,
        newJudgement
    };

    return <JudgementContext.Provider value={api}> {children} </JudgementContext.Provider>;

};
