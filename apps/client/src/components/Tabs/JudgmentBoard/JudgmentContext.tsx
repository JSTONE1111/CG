import React, { createContext, useEffect, useState } from 'react';
import { CommonGoodAPI } from '../../../api';
import { CGJudgment } from '../../../api/types';
import assert from 'assert';

export enum Verdict {
  ACCEPT = 'Accepted',
  REJECT = 'Rejected',
}

export type JudgmentState = Map<string, CGJudgment>;
interface APIState {
  useJudgments: (address: string) => JudgmentState;
  newJudgment: (newcase: CGJudgment) => Promise<CGJudgment>;
  updateJudgment: (judgment: CGJudgment) => Promise<CGJudgment>;
}

const initialState: JudgmentState = new Map<string, CGJudgment>();

const initialAPIState: APIState = {
  useJudgments: () => initialState,
  newJudgment: () => Promise.reject(),
  updateJudgment: () => Promise.reject(),
};

export const JudgmentContext = createContext(initialAPIState);

export const JudgmentProvider = ({
  children,
}: {
  children: React.ReactElement;
}) => {
  const [Judgments, setJudgments] =
    useState<Map<string, CGJudgment>>(initialState);

  const fetchJudgments = async (address: string): Promise<void> => {
    try {
      const Judgments = await CommonGoodAPI.getCommonGoodJudgments(address);
      const newMap = new Map<string, CGJudgment>();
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

  const upsertJudgment = (
    Judgments: JudgmentState,
    judgment: CGJudgment
  ) => {
    assert(judgment.id !== undefined);
    const id: string = judgment.id;
    Judgments.set(id, judgment);
    return Judgments;
  };

  const newJudgment = async (judgment: CGJudgment) => {
    const newCase: CGJudgment = await CommonGoodAPI.newJudgment(judgment);
    setJudgments((old) => {
      // TODO - deep copy required?
      const newState = upsertJudgment(old, newCase);
      return newState;
    });
    return newCase;
  };

  const updateJudgment = async (judgment: CGJudgment) => {
    const updatedCase = await CommonGoodAPI.updateJudgment(judgment);
    setJudgments((old) => {
      const newState = upsertJudgment(old, updatedCase);
      return newState;
    });
    return updatedCase;
  };

  const api: APIState = {
    useJudgments,
    newJudgment,
    updateJudgment,
  };

  return (
    <JudgmentContext.Provider value={api}>
      {' '}
      {children}{' '}
    </JudgmentContext.Provider>
  );
};
