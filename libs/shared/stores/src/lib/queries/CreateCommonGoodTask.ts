import {
  CommonGoodCreatePayload,
  commonGoodMetadataSchema,
} from '@commongood/shared/schema';
import { Signer, ethers } from 'ethers';
import moment from 'moment';
import { QueryTask } from '../QueryTask';
import { deployCommonGoodContract } from '@commongood/contracts';
import { MilestoneStruct } from '@commongood/shared/typechain';
import {
  Pinata,
  PinataClientParams,
  getBytes32FromIpfsHash,
} from '@commongood/shared/ipfs';
import { FormValidationError } from '../FormValidation';

export const submitCreateCommonGoodForm = async ({
  payload,
  clientParams,
  commonGoodFactoryAddress,
  signer,
}: {
  payload: CommonGoodCreatePayload;
  signer: Signer;
  commonGoodFactoryAddress: string;
  clientParams: PinataClientParams;
}) => {
  const metadata = commonGoodMetadataSchema.parse({
    ...payload,
    milestones: payload.milestones.map((milestone) => ({
      title: milestone.title,
    })),
    photos: new Map(),
  });
  await Promise.all(
    Array.from(payload.photos.entries()).map(async ([kind, photo]) => {
      const mainPhotoHash = await Pinata.pinFile(photo.file, clientParams);
      metadata.photos.set(kind, {
        index: 0,
        ipfsHash: mainPhotoHash,
      });
    })
  );
  const cid = await Pinata.pinJSON(metadata, clientParams);

  const CID = getBytes32FromIpfsHash(cid);
  const contents = JSON.stringify(metadata);
  const startDate = ethers.BigNumber.from(moment(payload.startDate).unix());
  let lastMilestoneStartDate = startDate;
  const milestones: MilestoneStruct[] = payload.milestones.map(
    (milestone, index) => {
      const { fundReleaseAmount, minRaisedAmount, dueDate } = milestone;
      const duration = ethers.BigNumber.from(moment(dueDate).unix()).sub(
        lastMilestoneStartDate
      );
      lastMilestoneStartDate = startDate.add(duration);
      return {
        duration,
        fundReleaseAmount,
        minRaisedAmount,
        index,
        CID,
      };
    }
  );
  // TODO: this is a hot fix, adminAddresses should be present in the next release:
  const adminAddresses = payload.admins?.map((admin) => admin.address) || [
    payload.team.address,
  ];

  return await deployCommonGoodContract(signer, commonGoodFactoryAddress, [
    {
      adminAddresses,
      teamAddress: payload.team.address,
      milestones,
      startDate,
    },
    {
      CID,
      contents,
    },
  ]);
};

export class CreateCommonGoodTask extends QueryTask<
  Awaited<ReturnType<typeof submitCreateCommonGoodForm>>,
  Parameters<typeof submitCreateCommonGoodForm>[0],
  FormValidationError<keyof CommonGoodCreatePayload>
> {
  queryFn = submitCreateCommonGoodForm;
}
