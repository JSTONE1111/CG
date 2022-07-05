/* eslint-disable @typescript-eslint/no-unsafe-call */
import { expect } from 'chai';
// import { ethers } from 'hardhat';
import { CommonGoodContractStatus } from '@commongood/shared/schema';
import { CommonGoodTestHelper } from './CommonGoodTestHelper';
// const SECONDS_IN_DAY = 86400;

const verdictComment = 'test comment';
const pledgeComment = 'test comment';

describe('CommonGood', () => {
  let helper: CommonGoodTestHelper;

  beforeEach(async () => {
    helper = await CommonGoodTestHelper.initialize();
  });

  describe('Pledge', () => {
    it('Pledge Token transfers to addresses', async () => {
      // transfer supporters pledge tokens
      await helper.transferMany([
        ['user1', '1000000'],
        ['user2', '2000000'],
      ]);
      const [user1Balance, user2Balance] = await helper.balanceOfMany([
        'user1',
        'user2',
      ]);
      expect(user1Balance.toString()).to.eq('1000000');
      expect(user2Balance.toString()).to.eq('2000000');
    });

    it('Common Good Contract Processes pledge', async () => {
      await helper.transferMany([
        ['user1', '2000000'],
        ['user2', '4000000'],
      ]);

      await expect(helper.pledge('user1', '1000000', pledgeComment)).to.emit(
        helper.commonGood,
        'Pledge'
      );
      await expect(helper.pledge('user2', '3000000', pledgeComment)).to.emit(
        helper.commonGood,
        'Pledge'
      );

      expect(await helper.getPledges('user1')).to.eq('1000000');
      expect(await helper.getPledges('user2')).to.eq('3000000');
      expect(await helper.getContractTotal()).to.eq('4000000');
    });
  });
  describe('WithdrawPledge', () => {
    it('Processes withdraw during fund raising', async () => {
      await helper.transfer('user1', '2000000');
      await expect(helper.pledge('user1', '1000000', pledgeComment)).to.emit(
        helper.commonGood,
        'Pledge'
      );
      expect(await helper.getPledges('user1')).to.eq('1000000');

      // const tx = await helper.withdrawPledge('user1');
      await expect(helper.withdrawPledge('user1')).to.emit(
        helper.commonGood,
        'WithdrawPledge'
      );
      expect(await helper.balanceOf('user1')).to.eq('2000000');
      expect(await helper.getPledges('user1')).to.eq('0');
      expect(await helper.getContractTotal()).to.eq('0');
    });
    it('Allow withdraw on project failed', async () => {
      const initialTransferAmount = helper.minPledge.add('1000000');
      await helper.transfer('user1', initialTransferAmount);
      const pledgeAmount = helper.minPledge.sub('10000')
      await expect(helper.pledge('user1', pledgeAmount, pledgeComment)).to.emit(
        helper.commonGood,
        'Pledge'
      );

      expect(await helper.getPledges('user1')).to.eq(pledgeAmount);
      expect(await helper.commonGood.status()).to.eq(CommonGoodContractStatus.FUND_RAISING);

      await helper.timeMachine('fundingDueAt');


      expect(await helper.commonGood.status()).to.eq(CommonGoodContractStatus.FUND_RAISING);

      await expect(helper.withdrawPledge('user1')).to.emit(
        helper.commonGood,
        'WithdrawPledge'
      );
      expect(await helper.commonGood.status()).to.eq(CommonGoodContractStatus.FUND_RAISING_TIMED_OUT);
      expect(await helper.balanceOf('user1')).to.eq(initialTransferAmount.toString());
      expect(await helper.getPledges('user1')).to.eq('0');
      expect(await helper.getContractTotal()).to.eq('0');
    });
  });

  describe('Claiming', () => {

    it('Claiming changes state, Emit Events and transfer balance to winner', async () => {

      await helper.transfer('user1', helper.minPledge.add('100000'));
      const totalPledge = helper.minPledge.add('10000')
      await helper.pledge('user1', totalPledge, pledgeComment);
      await helper.timeMachine('fundingDueAt');
      await expect(helper.judgeVerdict('user3', verdictComment)).to.emit(
        helper.commonGood,
        'JudgeVerdict'
      );
      expect(await await helper.commonGood.status()).to.eq(CommonGoodContractStatus.JUDGE_APPROVED);
      await expect(helper.claim('user3')).to.emit(
        helper.commonGood,
        'Claimed'
      );
      expect(await await helper.commonGood.status()).to.eq(CommonGoodContractStatus.FUNDS_CLAIMED);
      expect(await helper.balanceOf('user3')).to.eq(totalPledge.toString());
      expect(await helper.commonGood.totalPledge()).to.eq('0');
    });

  });
  describe('judgeVerdict', () => {
    it('fails verdict before verdict is due', async () => {
      await expect(helper.judgeVerdict('user3',  verdictComment)).to.revertedWith('FundRaising');
    });
    it('fails verdict past fundingDueAt when pledge not reached', async () => {
      await helper.timeMachine('fundingDueAt');
      await expect(helper.judgeVerdict('user3', verdictComment)).to.revertedWith(
        'FundRaisingFailed'
      );
    });
    it('Calling judgeVerdict past fundingDueAt when pledge reached emit event and changes status', async () => {
      await helper.transfer('user1', helper.minPledge.add('100000'));
      const totalPledge = helper.minPledge.add('10000')
      await helper.pledge('user1', totalPledge, pledgeComment);
      await helper.timeMachine('fundingDueAt');
      await expect(helper.judgeVerdict('user3', verdictComment)).to.emit(
        helper.commonGood,
        'JudgeVerdict'
      );
      expect(await await helper.commonGood.status()).to.eq(CommonGoodContractStatus.JUDGE_APPROVED);
    });
    it('Allows subsequent verdicts past fundingDueAt when min pledge reached & funds were not claimed', async () => {
      await helper.transfer('user1', helper.minPledge.add('100000'));
      await helper.pledge('user1', helper.minPledge.add('10000'), pledgeComment);
      await helper.timeMachine('fundingDueAt');
      await expect(helper.judgeVerdict('user3', verdictComment)).to.emit(
        helper.commonGood,
        'JudgeVerdict'
      );
      await expect(helper.judgeVerdict('user3', verdictComment)).to.emit(
        helper.commonGood,
        'JudgeVerdict'
      );
      expect(await await helper.commonGood.status()).to.eq(CommonGoodContractStatus.JUDGE_APPROVED);
    });
    it('Deny subsequent verdicts past fundingDueAt when min pledge was reached, if funds were claimed', async () => {
      await helper.transfer('user1', helper.minPledge.add('100000'));
      await helper.pledge('user1', helper.minPledge.add('10000'), pledgeComment);
      await helper.timeMachine('fundingDueAt');
      await expect(helper.judgeVerdict('user3', verdictComment)).to.emit(
        helper.commonGood,
        'JudgeVerdict'
      );
      await expect(helper.claim('user3')).to.emit(
        helper.commonGood,
        'Claimed'
      );
      await expect(helper.judgeVerdict('user3', verdictComment)).to.revertedWith('FundsClaimedAlready')
    });

    // });

    // User can not withdraw funds if common good is still raising.
    // User can withdraw funds if common good fails.
    // it('allowing withdrawing pledges for pledgers only', async () => {
    //   expect(helper.withdrawPledge('user2')).to.Throw('Only pledgers');
    // });

    // it('fails withdrawing pledges before reaching minPledgeDueTime', async () => {
    //   await helper.transfer('user1', '10000');
    //   await helper.pledge('user1', '1000');
    //   await helper.timeMachine('minPledgeDueTime', -10 * SECONDS_IN_DAY);
    //   expect(helper.withdrawPledge('user1')).to.Throw(
    //     'withdraw not allowed currently'
    //   );
  });

  // it('allow withdraws pledges after teaching mindPledgeDueTime', async () => {
  //   await helper.transfer('user1', '10000');
  //   await helper.pledge('user1', 1000);
  //   await helper.timeMachine('minPledgeDueTime', 10 * SECONDS_IN_DAY);

  //   expect(await helper.getPledges('user1')).to.eq(0);
  //   expect(await helper.balanceOf('user1')).to.eq('10000');
  // });
});
