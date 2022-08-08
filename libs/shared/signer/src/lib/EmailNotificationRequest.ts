import { AccountConnection } from '@commongood/shared/web3';
import { SignatureBody, signRequest, verifyRequest } from './signer';

export class EmailNotificationRequest {
  // client side:
  static signRequest = async (email: string, connection: AccountConnection) =>
    signRequest(
      {
        email,
      },
      connection
    );

  // server side:
  static verifyRequest = async ({ message, signature, address }: SignatureBody) => {
    return await verifyRequest<{ email: string }>({
      message,
      signature,
      address,
    });
  };
}
