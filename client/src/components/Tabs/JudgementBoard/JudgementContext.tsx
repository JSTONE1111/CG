import React, { createContext, useEffect, useState } from "react";
import { CommonGoodAPI } from "api";
import { CGJudgement } from "api/types";
import assert from "assert";

export enum Verdict {
    ACCEPT = "Accepted",
    REJECT = "Rejected"
};

export type JudgementState = Map<string, CGJudgement>
interface APIState {
	useJudgements: (address: string) => JudgementState;
    newJudgement: (newcase: CGJudgement) => Promise<CGJudgement>;
    updateJudgement: (judgement: CGJudgement) => Promise<CGJudgement>;
}

const initialState: JudgementState = new Map<string, CGJudgement>();

const initialAPIState: APIState = {
	useJudgements: () => initialState,
    newJudgement: () => Promise.reject(),
    updateJudgement: () => Promise.reject()
};

export const JudgementContext = createContext(initialAPIState);

export const JudgementProvider = ({ children }: {
    children: React.ReactElement;
}) => {

    const [judgements, setJudgements] = useState<Map<string, CGJudgement>>(initialState);

    const fetchJudgements = async (address: string): Promise<void> => {
        try {
            const judgements = await CommonGoodAPI.getJudgements(address);
            const newMap = new Map<string, CGJudgement>();
            for (let j of judgements) {
                newMap.set(j.id!, j);
            }
            setJudgements(newMap || initialState);
        } catch (err) {
            console.error(err);
        }
    };

	const useJudgements = (address: string) => {
		useEffect(() => {
			fetchJudgements(address);
		}, [address]);

		return judgements;
	};

    const upsertJudgement = (judgements: JudgementState, judgement: CGJudgement) => {
        assert(judgement.id !== undefined);
        let id: string = judgement.id;
        judgements.set(id, judgement);
        return judgements;
    }

    const newJudgement = async (judgement: CGJudgement) => {
        const newCase: CGJudgement = await CommonGoodAPI.newJudgement(judgement);
        setJudgements(old => {
            // TODO - deep copy required?
            const newState = upsertJudgement(old, newCase);
            return newState;
        })
        return newCase;
    };

    const updateJudgement = async (judgement: CGJudgement) => {
        const updatedCase = await CommonGoodAPI.updateJudgement(judgement);
        setJudgements(old => {
            const newState = upsertJudgement(old, updatedCase);
            return newState;
        })
        return updatedCase;
    };

    const api: APIState = {
        useJudgements,
        newJudgement,
        updateJudgement
    };

    return <JudgementContext.Provider value={api}> {children} </JudgementContext.Provider>;

};
