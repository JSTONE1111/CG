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
        this.hydrate({ getEoaRecord });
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
        this.hydrate({ CommonGoodPage });
      };
      return task;
    }
    return;
  }
  getCommonGoodListRefetchTask() {
    const task = new Tasks.GetCommonGoodListTask();
    task.onSuccess = async (CommonGoodList) => {
      this.hydrate({ CommonGoodList });
    };
    return task;
  }

  get pledgeHistory() {
    return this.getEoaRecord?.eoaRecord?.eoaRecord.pledges || [];
  }
}
