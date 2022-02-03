/* eslint-disable @typescript-eslint/no-unused-vars */
import gql from "graphql-tag";

const CommonGoodFactorySubscription = gql`
  subscription OnCommonGoodProcesses {
    commonGoodProcesses(orderBy: lastUpdateTime, orderDirection: desc) {
      id
      contractAddress
      initialiser
      judge
      lastUpdateTime
    }
  }
`;

const CommonGoodFactoryQuery = gql`
  query CommonGoodProcesses {
    commonGoodProcesses(orderBy: lastUpdateTime, orderDirection: desc) {
      id
      contractAddress
      initialiser
      judge
      lastUpdateTime
    }
  }
`;
