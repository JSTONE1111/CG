import { makeAutoObservable } from 'mobx';
import {
  commonGoodListQuerySchema,
  commonGoodPageQuerySchema,
  createSerializeQueries,
  getEoaRecordQuerySchema,
  SubgraphQueries,
} from '@commongood/shared/subgraph-client';
import omitBy from 'lodash/omitBy';
import z from 'zod';
import * as Tasks from './SubgraphTasks';

export type QueriesStoreHydrate = SubgraphQueries;

interface TasksStoreResolver {
  userAddress?: string;
}

export class SubgraphStore {
  CommonGoodList?: z.infer<typeof commonGoodListQuerySchema>;
  CommonGoodPage?: z.infer<typeof commonGoodPageQuerySchema>;
  getEoaRecord?: z.infer<typeof getEoaRecordQuerySchema>;
  resolver: TasksStoreResolver;

  constructor(queries: SubgraphQueries = {}, resolver: TasksStoreResolver) {
    makeAutoObservable(this);
    Object.assign(this, createSerializeQueries(queries));
    this.resolver = resolver;
  }

  hydrate(queries: SubgraphQueries) {
    this.CommonGoodList = undefined;
    this.CommonGoodPage = undefined;
    Object.assign(
      this,
      omitBy(createSerializeQueries(queries), (v) => v === undefined)
    );
  }
  get eoaTask() {
    const { userAddress } = this.resolver;
    if (userAddress) {
      const task = new Tasks.GetEoaRecordTask(userAddress);
      task.onSuccess = async (getEoaRecord) => {
        Object.assign(this, createSerializeQueries({ getEoaRecord }));
      };
      return task;
    }
    return;
  }
  get commonGoodPageRefetchTask() {
    const contractAddress =
      this.CommonGoodPage?.commonGoodRecord.contractAddress;
    if (contractAddress) {
      const task = new Tasks.GetCommonGoodPageTask({
        commonGoodId: contractAddress,
        id: contractAddress,
      });
      task.onSuccess = async (CommonGoodPage) => {
        Object.assign(this, createSerializeQueries({ CommonGoodPage }));
      };
      return task;
    }
    return;
  }
  getCommonGoodListRefetchTask() {
    const task = new Tasks.GetCommonGoodListTask();
    task.onSuccess = async (CommonGoodList) => {
      Object.assign(this, createSerializeQueries({ CommonGoodList }));
    };
    return task;
  }

  get pledgeHistory() {
    return this.getEoaRecord?.eoaRecord?.pledges || [];
  }
}
