import { create } from 'ipfs-http-client';
import { CID } from 'ipfs-http-client';

let client: ReturnType<typeof create>;

export interface IPFSClientParams {
  projectId: string;
  projectSecret: string;
}

export function getClient({ projectId, projectSecret }: IPFSClientParams) {
  if (!client) {
    client = create({
      host: 'ipfs.infura.io',
      port: 5001,
      protocol: 'https',
      headers: {
        authorization: `Basic ${btoa(`${projectId}:${projectSecret}`)}`,
      },
    });
  }
  return client!;
}

export class IPFS {
  static pinJSON = async <T>(
    json: T,
    clientPrams: IPFSClientParams
  ): Promise<CID> => {
    console.log('Creating ipfs metadata', json);
    const result = await getClient(clientPrams).add(JSON.stringify(json));
    console.log('json submitted to ipfs:', {
      json,
      result,
    });

    return result.cid;
  };

  static getPinnedCommonGoodMetadata = async <T>(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    cid: string
  ): Promise<T> => {
    throw new Error('getPinnedCommonGoodMetadata is not implemented yet');
  };
}
