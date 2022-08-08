import { AccountConnection } from '@commongood/shared/web3';
import { SignatureBody, signRequest, verifyRequest } from './signer';

export class JudgeSignatureRequest {
  // client side:
  static signRequest = async (commonGoodId: string, connection: AccountConnection) =>
    signRequest(
      {
        commonGoodId,
      },
      connection
    );

  // server side:
  static verifyRequest = async (payload: SignatureBody) => {
    return await verifyRequest<{ commonGoodId: string }>(payload);
  };
}
