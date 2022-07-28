import pinataClient, { PinataClient } from '@pinata/sdk';
import axios from 'axios';

let client: PinataClient;

export interface PinataClientParams {
  pinataApiKey: string;
  pinataSecretApiKey: string;
  environment: 'production' | string;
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
  static pinJSON = <T>(
    json: T,
    clientPrams: PinataClientParams,
    handle?: string
  ) =>
    getClient(clientPrams)
      .pinJSONToIPFS(json, {
        pinataMetadata: {
          keyvalues: {
            tag: clientPrams.environment === 'production' ? TAG : 'dev_' + TAG,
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

  static pinFile = async (file: File, clientParams: PinataClientParams) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('pinataOptions', '{"cidVersion": 1}');

    // NOT USING `pinata.pinFileToIPFS()` as this whole call should be done from a server not the front...
    // TODO: @amosel @danielr8
    const uploadedMetadata = await fetch(
      'https://api.pinata.cloud/pinning/pinFileToIPFS',
      {
        method: 'post',
        headers: {
          pinata_api_key: clientParams.pinataApiKey,
          pinata_secret_api_key: clientParams.pinataSecretApiKey,
        },
        body: formData,
      }
    ).then((res) => res.json());

    console.log({ uploadedMetadata });
    if (!uploadedMetadata.IpfsHash) {
      if ('error' in uploadedMetadata) {
        throw new Error(uploadedMetadata.error);
      } else {
        throw new Error('Failed file upload');
      }
    } else {
      return uploadedMetadata.IpfsHash;
    }
  };

  static getMetadata = <T>(ipfsHash: string, host: string) => {
    const url = `https://${host}/ipfs/${ipfsHash}`;
    return axios.get<T>(url).then((response) => {
      return response.data;
    });
  };
}
