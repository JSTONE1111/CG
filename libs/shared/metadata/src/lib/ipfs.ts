import { create } from 'ipfs-http-client';
import {
  CommonGoodMetadata,
  CommonGoodMetadataSchema,
} from '@commongood/shared/schema';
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
  static pinMetadata = async (
    metadata: CommonGoodMetadata,
    clientPrams: IPFSClientParams
  ): Promise<CID> => {
    console.log('Creating ipfs metadata', metadata);
    const result = await getClient(clientPrams).add(
      JSON.stringify(CommonGoodMetadataSchema.parse(metadata))
    );
    // return getBytes32FromIpfsHash(path);
    console.log('metadata submitted:', {
      metadata,
      result,
    });

    return result.cid;
  };

  static getPinnedCommonGoodMetadata = async (
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    cid: string
  ): Promise<CommonGoodMetadata> => {
    throw new Error('getPinnedCommonGoodMetadata is not implemented yet');
  };
}
