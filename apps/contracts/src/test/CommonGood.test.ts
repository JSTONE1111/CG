/* eslint-disable @typescript-eslint/no-unsafe-call */
import { expect } from 'chai';
import { ethers } from 'hardhat';
// import { CommonGoodContractStatus } from '@commongood/shared/schema';
import { CommonGoodTestHelper } from './CommonGoodTestHelper';
import { ONE_ETH } from './../constants';
import { CommonGoodContractStatus } from './types';
// const SECONDS_IN_DAY = 86400;

const pledgeComment = 'test comment';

describe('CommonGood', () => {
  let helper: CommonGoodTestHelper;

  beforeEach(async () => {
    helper = await CommonGoodTestHelper.initialize([{ count: 10 }]);
  });

  describe('Statuses', () => {
    it('is initially ACTIVE', async () => {
      await expect(await helper.commonGood.status()).to.eq(
        CommonGoodContractStatus.ACTIVE
      );
    });
    it('turns to FAILED after a milestone min raised amount is not reached at due date ', async () => {
      await helper.timeMachine('endDate');
      await expect(await helper.commonGood.getCurrentMilestone()).to.emit(
        helper.commonGood,
        'ProjectFailedFundraising'
      );
      expect(await helper.commonGood.status()).to.eq(
        CommonGoodContractStatus.FAILED
      );
    });
    it('turns to SUCCEEDED after a milestone min raised amount is reached at due date', async () => {
      await helper.pledge(
        'user1',
        ethers.BigNumber.from(helper.lastMilestone.minRaisedAmount).add(
          ONE_ETH
        ),
        pledgeComment
      );
      await helper.timeMachine('endDate');
      await expect(await helper.commonGood.getCurrentMilestone()).to.emit(
        helper.commonGood,
        'ProjectSucceededFundraising'
      );
      expect(await helper.commonGood.status()).to.eq(
        CommonGoodContractStatus.SUCCEEDED
      );
    });
  });
  describe('Milestones', () => {
    it('successfully move to the next milestone', async () => {
      expect(helper.milestones.length).eq(10);
      let milestoneIndex = 0;
      let pledgeAmount = ethers.BigNumber.from(
        helper.milestones[milestoneIndex].minRaisedAmount
      ).add(ONE_ETH);
      await helper.pledge('user1', pledgeAmount, pledgeComment);
      let amountPledged = pledgeAmount;

      await helper.timeMachine({
        milestoneIndex,
        type: 'EndDate',
      });
      await expect(await helper.commonGood.getCurrentMilestone()).to.emit(
        helper.commonGood,
        'NextMilestoneStarted'
      );
      expect(await helper.commonGood.claimableAmount()).to.eq(
        helper.milestones[milestoneIndex].fundReleaseAmount
      );
      expect(await helper.commonGood.balance()).to.eq(
        amountPledged.sub(helper.milestones[milestoneIndex].fundReleaseAmount)
      );
      expect(await helper.commonGood.currentMilestoneStartDate()).to.eq(
        helper.milestoneStartDate(milestoneIndex + 1)
      );
      await expect(await helper.commonGood.status()).to.eq(
        CommonGoodContractStatus.ACTIVE
      );
      // next milestone:
      milestoneIndex += 1;
      pledgeAmount = ethers.BigNumber.from(
        helper.milestones[milestoneIndex].minRaisedAmount
      )
        .sub(pledgeAmount)
        .add(ONE_ETH);

      await helper.pledge('user1', pledgeAmount, pledgeComment);
      amountPledged = amountPledged.add(pledgeAmount);

      await helper.timeMachine({
        milestoneIndex,
        type: 'EndDate',
      });

      await expect(await helper.commonGood.getCurrentMilestone()).to.emit(
        helper.commonGood,
        'NextMilestoneStarted'
      );
      expect(await helper.commonGood.claimableAmount()).to.eq(
        helper.claimableAmountAtMilestone(milestoneIndex)
      );
      // expect(await helper.commonGood.balance()).to.eq(
      //   amountPledged.sub(helper.milestones[milestoneIndex].fundReleaseAmount)
      // );

      expect(await helper.commonGood.currentMilestoneStartDate()).to.eq(
        helper.milestoneStartDate(milestoneIndex + 1)
      );
      await expect(await helper.commonGood.status()).to.eq(
        CommonGoodContractStatus.ACTIVE
      );

      // last milestone:
      milestoneIndex = helper.milestones.length - 1;
      pledgeAmount = ethers.BigNumber.from(
        helper.milestones[milestoneIndex].minRaisedAmount
      )
        .sub(pledgeAmount)
        .add(ONE_ETH);
      await helper.pledge('user1', pledgeAmount, pledgeComment);
      amountPledged = amountPledged.add(pledgeAmount);

      await helper.timeMachine({
        milestoneIndex,
        type: 'EndDate',
      });

      await expect(await helper.commonGood.getCurrentMilestone()).to.emit(
        helper.commonGood,
        'ProjectSucceededFundraising'
      );

      expect(await helper.commonGood.balance()).to.eq(ethers.BigNumber.from(0));
      expect(await helper.commonGood.claimableAmount()).to.eq(amountPledged);
      expect(await helper.commonGood.currentMilestoneStartDate()).to.eq(
        helper.milestoneStartDate(milestoneIndex)
      );
      await expect(await helper.commonGood.status()).to.eq(
        CommonGoodContractStatus.SUCCEEDED
      );
    });

    it('fast forwards milestones if a milestones was skipped.', async () => {
      expect(helper.milestones.length).eq(10);
      // one milestone before last:
      let milestoneIndex = helper.milestones.length - 1 - 1;
      let pledgeAmount = ethers.BigNumber.from(
        helper.milestones[milestoneIndex].minRaisedAmount
      ).add(ONE_ETH);

      await helper.pledge('user1', pledgeAmount, pledgeComment);
      await helper.timeMachine({
        milestoneIndex,
        type: 'EndDate',
      });
      await expect(await helper.commonGood.getCurrentMilestone()).to.emit(
        helper.commonGood,
        'NextMilestoneStarted'
      );
      await expect(await helper.commonGood.currentMilestoneStartDate()).to.eq(
        helper.milestoneStartDate(milestoneIndex + 1)
      );
      await expect(await helper.commonGood.getMilestoneIndex()).to.eq(
        milestoneIndex + 1
      );
      await expect(await helper.commonGood.status()).to.eq(
        CommonGoodContractStatus.ACTIVE
      );

      // last milestone:
      milestoneIndex = helper.milestones.length - 1;
      pledgeAmount = ethers.BigNumber.from(
        helper.milestones[milestoneIndex].minRaisedAmount
      )
        .sub(pledgeAmount)
        .add(ONE_ETH);
      await helper.pledge('user1', pledgeAmount, pledgeComment);
      await helper.timeMachine({
        milestoneIndex,
        type: 'EndDate',
      });

      await expect(await helper.commonGood.getCurrentMilestone()).to.emit(
        helper.commonGood,
        'ProjectSucceededFundraising'
      );
    });

    it('fails the project when a milestones min amount is not achieved', async () => {
      const milestoneIndex = 0;
      const pledgeAmount = ethers.BigNumber.from(
        helper.milestones[milestoneIndex].minRaisedAmount
      ).div(ethers.BigNumber.from(100));
      await helper.pledge('user1', pledgeAmount, pledgeComment);
      await helper.timeMachine({
        milestoneIndex,
        type: 'EndDate',
      });
      await expect(await helper.commonGood.getCurrentMilestone()).to.emit(
        helper.commonGood,
        'ProjectFailedFundraising'
      );
      await expect(await helper.commonGood.status()).to.eq(
        CommonGoodContractStatus.FAILED
      );
    });
  });

  describe('Pledge', () => {
    it('Processes pledges', async () => {
      const [user1Balance, user2Balance] = await helper.balanceOfMany([
        'user1',
        'user2',
      ]);
      const user1PledgeAmount = ONE_ETH;
      const tx1 = await helper.pledge(
        'user1',
        user1PledgeAmount,
        pledgeComment
      );

      await expect(tx1)
        .to.emit(helper.commonGood, 'Pledge')
        .withArgs(
          helper.accounts.user1.address,
          user1PledgeAmount,
          pledgeComment
        );

      const user2PledgeAmount = ONE_ETH.mul(2);
      const tx2 = await helper.pledge('user2', ONE_ETH.mul(2), pledgeComment);
      await expect(tx2)
        .to.emit(helper.commonGood, 'Pledge')
        .withArgs(
          helper.accounts.user2.address,
          user2PledgeAmount,
          pledgeComment
        );

      expect(await helper.getPledges('user1')).to.eq(ONE_ETH);
      expect(await helper.getPledges('user2')).to.eq(ONE_ETH.mul(2));
      expect(await helper.getContractBalance()).to.eq(
        user1PledgeAmount.add(user2PledgeAmount)
      );
      expect(await helper.balanceOf('user1')).to.not.eq(user1Balance);
      expect(await helper.balanceOf('user2')).to.not.eq(user2Balance);
    });
    it('reverts if amount is 0', async () => {
      await expect(
        helper.pledge('user1', ethers.BigNumber.from('0'), pledgeComment)
      ).to.revertedWith('NotAcceptingZeroPledgeAmounts');
    });
  });
  describe('WithdrawPledge', () => {
    it('Does Not processes withdraw during fund raising', async () => {
      await helper.pledge('user1', ONE_ETH, pledgeComment);
      await expect(helper.withdrawPledge('user1')).to.revertedWith(
        'OnlyFailedProject'
      );
    });
    it('Withdraw if Project failed', async () => {
      const [user1Balance] = await helper.balanceOfMany(['user1', 'user2']);
      const user1PledgeAmount = ONE_ETH;
      await helper.pledge('user1', user1PledgeAmount, pledgeComment);
      await helper.timeMachine('endDate');
      await expect(await helper.commonGood.status()).to.eq(
        CommonGoodContractStatus.ACTIVE
      );
      await expect(await helper.commonGood.getCurrentMilestone()).to.emit(
        helper.commonGood,
        'ProjectFailedFundraising'
      );
      await expect(await helper.withdrawPledge('user1')).to.emit(
        helper.commonGood,
        'WithdrawPledge'
      );
      await expect(await helper.balanceOf('user1')).to.gt(
        user1Balance.sub(user1PledgeAmount)
      );

      // .to.emit(helper.commonGood, 'WithdrawPledge')
      // .withArgs(helper.accounts.user1.address, user1PledgeAmount);

      // expect(await helper.balanceOf('user1')).to.eq('2000000');
      // expect(await helper.getPledges('user1')).to.eq('0');
      // expect(await helper.getContractBalance()).to.eq('0');
    });
    //   it.skip('Allow withdraw on project failed', async () => {
    //     const initialFundsAmount = await helper.balanceOf('user1');
    //     const pledgeAmount = initialFundsAmount.sub('10000');
    //     await expect(helper.pledge('user1', pledgeAmount, pledgeComment)).to.emit(
    //       helper.commonGood,
    //       'Pledge'
    //     ).withArgs([helper.accounts.user1.address, pledgeAmount]);

    //     expect(await helper.getPledges('user1')).to.eq(pledgeAmount);
    //     expect(await helper.commonGood.status()).to.eq(CommonGoodContractStatus.ACTIVE);

    //     await expect(
    //       helper.commonGood.judgeReject('just reject')
    //     ).to.emit(helper.commonGood, 'ProjectFailedByJudge');

    //     expect(await helper.commonGood.status()).to.eq(CommonGoodContractStatus.FAILED);

    //     await expect(helper.withdrawPledge('user1')).to.emit(
    //       helper.commonGood,
    //       'WithdrawPledge'
    //     );
    //     expect(await helper.balanceOf('user1')).to.eq(initialFundsAmount.toString());
    //     expect(await helper.getPledges('user1')).to.eq('0');
    //     expect(await helper.getContractBalance()).to.eq('0');
    //   });
  });

  // describe('Claim', () => {

  //   it('Claiming changes state, Emit Events and transfer balance to team', async () => {

  //     const totalPledge = helper.totalRaisedAmount.add('10000');

  //     await helper.pledge('user1', totalPledge, pledgeComment);
  //     await helper.timeMachine('fundingDueAt');
  //     await expect(helper.judgeReject(verdictComment)).to.emit(
  //       helper.commonGood,
  //       'ProjectFailedByJudge'
  //     );
  //     expect(await await helper.commonGood.status()).to.eq(CommonGoodContractStatus.FAILED);

  //     await expect(helper.claim('team')).to.emit(
  //       helper.commonGood,
  //       'Claimed'
  //     );
  //     expect(await await helper.commonGood.status()).to.eq(CommonGoodContractStatus.FUNDS_CLAIMED);
  //     expect(await helper.balanceOf('team')).to.eq(totalPledge.toString());
  //     expect(await helper.commonGood.balance()).to.eq('0');
  //   });

  // });

  // it('allow withdraws pledges after teaching mindPledgeDueTime', async () => {
  //   await helper.transfer('user1', '10000');
  //   await helper.pledge('user1', 1000);
  //   await helper.timeMachine('minPledgeDueTime', 10 * SECONDS_IN_DAY);

  //   expect(await helper.getPledges('user1')).to.eq(0);
  //   expect(await helper.balanceOf('user1')).to.eq('10000');
  // });
});
