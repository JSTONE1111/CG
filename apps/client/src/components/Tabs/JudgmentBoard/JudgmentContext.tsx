import React, { createContext, useEffect, useState } from 'react';
import { CommonGoodAPI } from '../../../api';
import { CGJudgement } from '../../../api/types';
import assert from 'assert';

export enum Verdict {
  ACCEPT = 'Accepted',
  REJECT = 'Rejected',
}

export type JudgmentState = Map<string, CGJudgement>;
interface APIState {
  useJudgments: (address: string) => JudgmentState;
  newJudgement: (newcase: CGJudgement) => Promise<CGJudgement>;
  updateJudgement: (judgement: CGJudgement) => Promise<CGJudgement>;
}

const initialState: JudgmentState = new Map<string, CGJudgement>();

const initialAPIState: APIState = {
  useJudgments: () => initialState,
  newJudgement: () => Promise.reject(),
  updateJudgement: () => Promise.reject(),
};

export const JudgementContext = createContext(initialAPIState);

export const JudgementProvider = ({
  children,
}: {
  children: React.ReactElement;
}) => {
  const [Judgments, setJudgments] =
    useState<Map<string, CGJudgement>>(initialState);

  const fetchJudgments = async (address: string): Promise<void> => {
    try {
      const Judgments = await CommonGoodAPI.getCommonGoodJudgments(address);
      const newMap = new Map<string, CGJudgement>();
      for (const j of Judgments) {
        newMap.set(j.id!, j);
      }
      setJudgments(newMap || initialState);
    } catch (err) {
      console.error(err);
    }
  };

  const useJudgments = (address: string) => {
    useEffect(() => {
      fetchJudgments(address);
    }, [address]);

    return Judgments;
  };

  const upsertJudgement = (
    Judgments: JudgmentState,
    judgement: CGJudgement
  ) => {
    assert(judgement.id !== undefined);
    const id: string = judgement.id;
    Judgments.set(id, judgement);
    return Judgments;
  };

  const newJudgement = async (judgement: CGJudgement) => {
    const newCase: CGJudgement = await CommonGoodAPI.newJudgement(judgement);
    setJudgments((old) => {
      // TODO - deep copy required?
      const newState = upsertJudgement(old, newCase);
      return newState;
    });
    return newCase;
  };

  const updateJudgement = async (judgement: CGJudgement) => {
    const updatedCase = await CommonGoodAPI.updateJudgement(judgement);
    setJudgments((old) => {
      const newState = upsertJudgement(old, updatedCase);
      return newState;
    });
    return updatedCase;
  };

  const api: APIState = {
    useJudgments,
    newJudgement,
    updateJudgement,
  };

  return (
    <JudgementContext.Provider value={api}>
      {' '}
      {children}{' '}
    </JudgementContext.Provider>
  );
};
