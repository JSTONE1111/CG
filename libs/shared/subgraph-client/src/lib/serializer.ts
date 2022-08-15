import { zodArrayIgnoreUnknown } from '@commongood/shared/schema';
import { z } from 'zod';
import { commonGoodRecordFragmentSchema } from './fragments/commonGoodRecord';
import { pledgeHistorySchema } from './fragments/pledgeRecords';
import { uniswapBundleSchema } from './fragments/uniswapBundle';
import { eoaRecordSchema } from './fragments/eoaRecordSchema';
import { SubgraphQueries } from './types';

export type SerializedSubgraphQueries = ReturnType<
  typeof createSerializeQueries
>;

export const commonGoodListQuerySchema = z
  .object({
    commonGoodRecords: zodArrayIgnoreUnknown(commonGoodRecordFragmentSchema),
  })
  .transform(({ commonGoodRecords }) => commonGoodRecords);

export const commonGoodPageQuerySchema = z.object({
  commonGoodRecord: commonGoodRecordFragmentSchema,
  pledgeEventRecords: pledgeHistorySchema,
  bundles: uniswapBundleSchema,
});

export const getEoaRecordQuerySchema = z.object({
  eoaRecord: eoaRecordSchema,
});

export const createSerializeQueries = (queries: SubgraphQueries) => ({
  CommonGoodList:
    queries.CommonGoodList &&
    commonGoodListQuerySchema.parse(queries.CommonGoodList),
  CommonGoodPage:
    queries.CommonGoodPage &&
    commonGoodPageQuerySchema.parse(queries.CommonGoodPage),
  getEoaRecord:
    queries.getEoaRecord && getEoaRecordQuerySchema.parse(queries.getEoaRecord),
});
