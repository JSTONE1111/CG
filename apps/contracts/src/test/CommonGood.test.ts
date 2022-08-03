import { expect } from 'chai';
import { ethers } from 'hardhat';
// import { CommonGoodContractStatus } from '@commongood/shared/schema';
import { CommonGoodTestHelper } from './CommonGoodTestHelper';
import { ONE_ETH, ZERO_ETH } from '@commongood/shared/constants';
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
      await helper.timeMachine('EndDate');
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
      await helper.timeMachine('EndDate');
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

      expect(await helper.commonGood.balance()).to.eq(ZERO_ETH);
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
    it('Reverts zero pledge amount', async () => {
      await expect(
        helper.pledge('user1', ZERO_ETH, pledgeComment)
      ).to.be.revertedWith('PledgeAmountMustBeGreaterThan_0');
    });
    it('Reverts pledge when not active', async () => {
      await helper.timeMachine('EndDate');
      await expect(
        helper.pledge('user1', ONE_ETH, pledgeComment)
      ).to.be.revertedWith('CommonGoodContractMustBeActive');
    });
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
  });
  describe('WithdrawPledge', () => {
    it('reverts withdrawal during fund raising', async () => {
      await helper.pledge('user1', ONE_ETH, pledgeComment);
      await expect(helper.withdrawPledge('user1')).to.revertedWith(
        'OnlyFailedProject'
      );
    });
    it('reverts withdrawal if the project succeeded', async () => {
      const pledgeAmount = ethers.BigNumber.from(
        helper.claimableAmountAtMilestone('last')
      ).add(ONE_ETH);
      await helper.pledge('user1', pledgeAmount, pledgeComment);
      await helper.timeMachine('EndDate');
      await expect(helper.withdrawPledge('user1')).to.revertedWith(
        'OnlyFailedProject'
      );
    });

    it('Withdraw succeeds if Project failed', async () => {
      const [user1Balance] = await helper.balanceOfMany(['user1', 'user2']);
      const user1PledgeAmount = ONE_ETH;
      await helper.pledge('user1', user1PledgeAmount, pledgeComment);
      await helper.timeMachine('EndDate');
      await expect(await helper.commonGood.status()).to.eq(
        CommonGoodContractStatus.ACTIVE
      );
      await expect(await helper.commonGood.getCurrentMilestone()).to.emit(
        helper.commonGood,
        'ProjectFailedFundraising'
      );
      await expect(await helper.commonGood.status()).to.eq(
        CommonGoodContractStatus.FAILED
      );
      await expect(await helper.withdrawPledge('user1')).to.emit(
        helper.commonGood,
        'WithdrawPledge'
      );
      await expect(await helper.balanceOf('user1')).to.gt(
        user1Balance.sub(user1PledgeAmount)
      );
    });
  });

  describe('Claim', () => {
    it('Simple Claiming changes state, Emit Events and transfer balance to team', async () => {
      expect(helper.milestones.length).eq(10);
      const milestoneIndex = 0;
      const pledgeAmount = ethers.BigNumber.from(
        helper.milestones[milestoneIndex].minRaisedAmount
      ).add(ONE_ETH);

      await helper.pledge('user1', pledgeAmount, pledgeComment);
      await helper.timeMachine({
        milestoneIndex,
        type: 'EndDate',
      });

      const prevTeamBalance = await helper.balanceOf('team');
      await expect(await helper.claim('team'))
        .to.emit(helper.commonGood, 'Claimed')
        .withArgs(
          helper.milestones[milestoneIndex].fundReleaseAmount,
          helper.accounts.team.address
        );

      expect(await helper.commonGood.balance()).to.eq(
        pledgeAmount.sub(helper.milestones[milestoneIndex].fundReleaseAmount)
      );
      expect(await helper.commonGood.claimableAmount()).to.eq(ZERO_ETH);
      // we need to deduce gas so instead we just validate the amount is bigger:
      expect(await helper.balanceOf('team')).to.gt(prevTeamBalance);
    });
    it('Claiming for multiple milestones, Emit Events and transfer balance to team', async () => {
      expect(helper.milestones.length).eq(10);

      // next milestone:
      const milestoneIndex = 3;
      const pledgeAmount = ethers.BigNumber.from(
        helper.milestones[milestoneIndex].minRaisedAmount
      ).add(ethers.BigNumber.from('1000000'));

      await helper.pledge('user1', pledgeAmount, pledgeComment);

      await helper.timeMachine({
        milestoneIndex,
        type: 'EndDate',
      });
      const prevTeamBalance = await helper.balanceOf('team');

      expect(await helper.claim('team'))
        .to.emit(helper.commonGood, 'Claimed')
        .withArgs(
          helper.claimableAmountAtMilestone(milestoneIndex),
          helper.accounts.team.address
        );

      expect(await helper.commonGood.claimableAmount()).to.eq(ZERO_ETH);
      // // we need to deduce gas so instead we just validate the amount is bigger:
      expect(await helper.balanceOf('team')).to.gt(prevTeamBalance);
    });
    it('allows claiming amount where some amount was not claimed before failed', async () => {
      expect(helper.milestones.length).eq(10);
      const lastSuccessfulMilestoneIndex = 3;
      const milestoneIndex = 5;
      let pledgeAmount = ethers.BigNumber.from(
        helper.milestones[lastSuccessfulMilestoneIndex].minRaisedAmount
      ).add('10');

      await helper.pledge('user1', pledgeAmount, pledgeComment);

      await helper.timeMachine({
        milestoneIndex,
        type: 'EndDate',
      });

      // update state;
      await helper.commonGood.getCurrentMilestone();

      await expect(await helper.commonGood.status()).to.eq(
        CommonGoodContractStatus.FAILED
      );
      await expect(await helper.commonGood.claimableAmount()).to.eq(
        helper.claimableAmountAtMilestone(lastSuccessfulMilestoneIndex)
      );

      const prevTeamBalance = await helper.balanceOf('team');
      await expect(await helper.claim('team'))
        .to.emit(helper.commonGood, 'Claimed')
        .withArgs(
          helper.claimableAmountAtMilestone(lastSuccessfulMilestoneIndex),
          helper.accounts.team.address
        );

      expect(await helper.commonGood.claimableAmount()).to.eq(ZERO_ETH);
      // we need to deduce gas so instead we just validate the amount is bigger:
      expect(await helper.balanceOf('team')).to.gt(prevTeamBalance);

      // // last milestone
      // milestoneIndex = helper.milestones.length - 1;
      // pledgeAmount = ethers.BigNumber.from(
      //   helper.claimableAmountAtMilestone(milestoneIndex)
      // )
      //   .sub(pledged)
      //   .add(ONE_ETH);

      // await helper.pledge('user1', pledgeAmount, pledgeComment);
      // await helper.timeMachine({
      //   milestoneIndex,
      //   type: 'EndDate',
      // });

      // const amount = await (await helper.commonGood.claimableAmount()).toString();
      // console.log({ amount });
      // await expect().to.eq(ZERO_ETH);

      // (amount, teamAddress)
      // expect(await await helper.commonGood.status()).to.eq(CommonGoodContractStatus.FAILED);

      // await expect(helper.claim('team')).to.emit(
      //   helper.commonGood,
      //   'Claimed'
      // );
      // expect(await await helper.commonGood.status()).to.eq(CommonGoodContractStatus.FUNDS_CLAIMED);
      // expect(await helper.balanceOf('team')).to.eq(totalPledge.toString());
      // expect(await helper.commonGood.balance()).to.eq('0');
    });
    it('fails if milestone did not evaluate', async () => {
      const milestoneIndex = 0;
      const pledgeAmount = ethers.BigNumber.from(
        helper.milestones[milestoneIndex].minRaisedAmount
      ).add(ONE_ETH);

      await helper.pledge('user1', pledgeAmount, pledgeComment);
      await helper.timeMachine({
        milestoneIndex,
        type: 'StartDate',
      });

      expect(helper.claim('team')).to.revertedWith('NoClaimableAmount');
    });
    it('fails if not done by team', async () => {
      expect(helper.milestones.length).eq(10);
      const milestoneIndex = 0;
      const pledgeAmount = ethers.BigNumber.from(
        helper.milestones[milestoneIndex].minRaisedAmount
      ).add(ONE_ETH);

      await helper.pledge('user1', pledgeAmount, pledgeComment);
      await helper.timeMachine({
        milestoneIndex,
        type: 'EndDate',
      });

      await expect(helper.claim('user1')).to.revertedWith('NotTeam');
    });
    it('fails if amount is already claimed', async () => {
      expect(helper.milestones.length).eq(10);
      const milestoneIndex = 3;
      const pledgeAmount = ethers.BigNumber.from(
        helper.milestones[milestoneIndex].minRaisedAmount
      ).add(ONE_ETH);

      await helper.pledge('user1', pledgeAmount, pledgeComment);
      await helper.timeMachine({
        milestoneIndex,
        type: 'EndDate',
      });

      await expect(helper.claim('team'))
        .to.emit(helper.commonGood, 'Claimed')
        .withArgs(
          helper.claimableAmountAtMilestone(milestoneIndex),
          helper.accounts.team.address
        );

      await expect(helper.claim('team')).to.revertedWith('NoClaimableAmount');
    });

    it('succeeds when project succeeded', async () => {
      expect(helper.milestones.length).eq(10);
      const milestoneIndex = helper.milestones.length - 1;
      const pledgeAmount = ethers.BigNumber.from(
        helper.milestones[milestoneIndex].minRaisedAmount
      ).add(ONE_ETH);

      await helper.pledge('user1', pledgeAmount, pledgeComment);
      await helper.timeMachine('EndDate');
      await helper.commonGood.getCurrentMilestone();
      await expect(await helper.commonGood.status()).to.eq(
        CommonGoodContractStatus.SUCCEEDED
      );
      await expect(await helper.commonGood.claimableAmount()).to.eq(
        pledgeAmount
      );
      await expect(await helper.commonGood.balance()).to.eq(ZERO_ETH);
    });

    // it('allow withdraws pledges after teaching mindPledgeDueTime', async () => {
    //   await helper.transfer('user1', '10000');
    //   await helper.pledge('user1', 1000);
    //   await helper.timeMachine('minPledgeDueTime', 10 * SECONDS_IN_DAY);

    //   expect(await helper.getPledges('user1')).to.eq(0);
    //   expect(await helper.balanceOf('user1')).to.eq('10000');
  });
});
