import pinataClient, { PinataClient } from '@pinata/sdk';
import axios from 'axios';

let client: PinataClient;

export interface PinataClientParams {
  pinataApiKey: string;
  pinataSecretApiKey: string;
}

function getClient({ pinataApiKey, pinataSecretApiKey }: PinataClientParams) {
  if (!client) {
    client = pinataClient(pinataApiKey, pinataSecretApiKey);
  }
  return client!;
}

const TAG = 'cg_project_metadata';
const handleHandle = (handle?: string) =>
  handle ? `cg-@${handle}-metadata` : 'cg-metadata.json';

export class Pinata {
  static pinJSON = async <T>(
    json: T,
    clientPrams: PinataClientParams,
    handle?: string
  ) =>
    getClient(clientPrams)
      .pinJSONToIPFS(json, {
        pinataMetadata: {
          keyvalues: {
            tag: process.env.NODE_ENV === 'production' ? TAG : 'dev_' + TAG,
          } as any,
          name: handleHandle(handle),
        },
      })
      .then((uploadedMetadata) => {
        if (!uploadedMetadata.IpfsHash) {
          throw new Error('Failed to upload project metadata.');
        } else {
          return uploadedMetadata.IpfsHash;
        }
      });

  static getMetadata = async <T>(ipfsHash: string, host: string) => {
    const url = `https://${host}/ipfs/${ipfsHash}`;
    return axios.get<T>(url).then((response) => {
      return response.data;
    });
  };
}
