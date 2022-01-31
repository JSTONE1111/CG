import gql from 'graphql-tag';
import { CommonGood } from './types';

export const CommonGoodFactoryQuery = gql`
  subscription {
    commonGoodProcesses(orderBy: lastUpdateTime, orderDirection: desc) {
      id
      contractAddress
      initialiser
      judge
      lastUpdateTime
    }
  }
`;
export interface CommonGoodFactoryQueryQueryResults {
  commonGoodProcesses: CommonGood[];
}
