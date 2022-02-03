export type { CommonGoodProcess } from './lib/generated/generated';

export { useSubscription } from './lib/hooks';
export {
  useOnCommonGoodProcessesSubscription,
  useCommonGoodProcessesQuery,
  subscribeOnCommonGoodProcesses,
  queryCommonGoodProcesses,
} from './lib/generated/generated';
export { SubgraphDataProvider } from './lib/context';
export { createClient } from './lib/client';
