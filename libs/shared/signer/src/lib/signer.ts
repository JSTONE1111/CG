import { ethers } from 'ethers';
import { AccountConnection } from '@commongood/shared/web3';
import { MessageCoder, MessageCoderConfig } from './MessageCoder';

export interface SignatureBody {
  message: string;
  signature: string;
  address: string;
}

// client side
export const signRequest = async <T extends Record<string, string>>(
  object: T,
  connection: AccountConnection,
  config?: MessageCoderConfig
): Promise<SignatureBody> => {
  const { account: address } = connection;
  const encoder = new MessageCoder(config);
  const message = encoder.encode({
    ...object,
    address,
  });
  const signature = await connection.signer.signMessage(message);
  return { message, signature, address };
};

// server side
export const verifyRequest = async <T extends Record<string, string>>(
  { message, signature, address }: SignatureBody,
  config?: MessageCoderConfig
) => {
  if (address === (await ethers.utils.verifyMessage(message, signature))) {
    const encoder = new MessageCoder<T & { address: string }>(config);
    return encoder.decode(message);
  }
  return null;
};
