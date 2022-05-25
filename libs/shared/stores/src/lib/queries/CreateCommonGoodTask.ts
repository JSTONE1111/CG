import { Signer, ethers } from 'ethers';
import moment from 'moment';
import { QueryTask } from '../QueryTask';
import { CreateCommonGoodFormSubmit } from '@commongood/shared/schema';
// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import { deployCommonGoodContract } from '@commongood/contracts';
import { Pinata, PinataClientParams } from '@commongood/shared/metadata';
import { FormValidationError } from '../FormValidation';
import { getBytes32FromIpfsHash } from '@commongood/shared/subgraph-utils';

const submitCreateCommonGoodForm = async ({
  processDueTime,
  minPledgeDueTime,
  minPledge,
  pledgeToken,
  title,
  description,
  objectives,
  judgeInfo,
  initiator,
  projectChannel,
  suggestedPledgeAmounts,
  clientParams,
  commonGoodFactoryAddress,
  signer,
}: CreateCommonGoodFormSubmit & {
  signer: Signer;
  commonGoodFactoryAddress: string;
  from: string;
  clientParams: PinataClientParams;
}) => {
  const cid = await Pinata.pinMetadata(
    {
      title,
      description,
      objectives,
      initiator,
      judgeInfo,
      pledgeToken,
      projectChannel,
      suggestedPledgeAmounts: suggestedPledgeAmounts.map((amount, index) => {
        try {
          return ethers.utils
            .parseUnits(amount, pledgeToken.decimals)
            .toString();
        } catch (err) {
          //input amount metadata.suggestedPledgeAmounts.${}
          throw new FormValidationError(
            `metadata.suggestedPledgeAmounts.${index}`,
            'Failed to parse'
          );
        }
      }),
    },
    clientParams
  );

  // console.log('CID base', { version: cid.version, string: cid.toString() });

  return await deployCommonGoodContract(signer, commonGoodFactoryAddress, [
    // _judge: string,
    judgeInfo.address,
    // _conditionDataId: ethers.utils.BytesLike,
    getBytes32FromIpfsHash(cid),
    // _processDueTime: ethers.BigNumberish,
    ethers.BigNumber.from(moment(processDueTime).unix()),
    // _minPledge: ethers.BigNumberish,
    ethers.utils.parseUnits(
      minPledge.toString(),
      pledgeToken.decimals.toString()
    ),
    // _minPledgeDueTime: ethers.BigNumberish,
    ethers.BigNumber.from(moment(minPledgeDueTime).unix()),
    // _pledgeToken: string
    pledgeToken.address,
    {},
  ]).then(({ contractAddress }) => contractAddress);
};

export class CreateCommonGoodTask extends QueryTask<
  Awaited<ReturnType<typeof submitCreateCommonGoodForm>>,
  Parameters<typeof submitCreateCommonGoodForm>[0],
  FormValidationError<keyof CreateCommonGoodFormSubmit>
> {
  queryFn = (variables: Parameters<typeof submitCreateCommonGoodForm>[0]) =>
    submitCreateCommonGoodForm(variables);
}
