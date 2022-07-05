import { CommonGoodMetadata } from '@commongood/shared/schema';
import { Signer, ethers } from 'ethers';
import moment from 'moment';
import { QueryTask } from '../QueryTask';
import { CreateCommonGoodFormSubmit } from '@commongood/shared/schema';
// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import { deployCommonGoodContract } from '@commongood/contracts';
import {
  Pinata,
  PinataClientParams,
  getBytes32FromIpfsHash,
} from '@commongood/shared/ipfs';
import { FormValidationError } from '../FormValidation';

export const submitCreateCommonGoodForm = async ({
  verdictDueAt,
  fundingDueAt,
  minPledgeAmount,
  pledgeToken,
  title,
  description,
  objectives,
  judge,
  operator,
  initiator,
  projectChannel,
  suggestedPledgeAmounts,
  clientParams,
  commonGoodFactoryAddress,
  signer,
}: CreateCommonGoodFormSubmit & {
  signer: Signer;
  commonGoodFactoryAddress: string;
  clientParams: PinataClientParams;
}) => {
  const contents: CommonGoodMetadata = {
    title,
    description,
    objectives,
    initiator,
    judge,
    operator,
    pledgeToken,
    projectChannel,
    suggestedPledgeAmounts: suggestedPledgeAmounts.map((amount, index) => {
      try {
        return ethers.utils.parseUnits(amount, pledgeToken.decimals).toString();
      } catch (err) {
        //input amount metadata.suggestedPledgeAmounts.${}
        throw new FormValidationError(
          `metadata.suggestedPledgeAmounts.${index}`,
          'Failed to parse'
        );
      }
    }),
  };
  const cid = await Pinata.pinJSON(contents, clientParams);

  return await deployCommonGoodContract(signer, commonGoodFactoryAddress, [
    // _judge: string,
    judge.address,
    operator.address,
    ethers.utils.parseUnits(
      minPledgeAmount.toString(),
      pledgeToken.decimals.toString()
    ),
    ethers.BigNumber.from(moment(verdictDueAt).unix()),
    ethers.BigNumber.from(moment(fundingDueAt).unix()),
    pledgeToken.address,
    {
      CID: getBytes32FromIpfsHash(cid),
      contents: JSON.stringify(contents),
    },
  ]);
};

export class CreateCommonGoodTask extends QueryTask<
  Awaited<ReturnType<typeof submitCreateCommonGoodForm>>,
  Parameters<typeof submitCreateCommonGoodForm>[0],
  FormValidationError<keyof CreateCommonGoodFormSubmit>
> {
  queryFn = submitCreateCommonGoodForm;
}
