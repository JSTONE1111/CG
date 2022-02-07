import serverless from 'serverless-http';
import * as AWSLambda from 'aws-lambda';
import { getApp } from '../server';
import { startDatabaseAsync, stopDatabase } from '../database';
import { startWeb3Service } from '../service/contracts/web3';

export const handler = async (
  event: AWSLambda.APIGatewayProxyEvent | AWSLambda.APIGatewayProxyEventV2,
  context: AWSLambda.Context
): Promise<
  AWSLambda.APIGatewayProxyResult | AWSLambda.APIGatewayProxyStructuredResultV2
> => {
  try {
    await startDatabaseAsync();
    startWeb3Service();
    const result = await serverless(getApp(process.env.API_BASE_URL))(
      event,
      context
    );
    return result;
  } finally {
    stopDatabase();
  }
};
