//// SPDX-License-Identifier: MIT
pragma solidity ^0.8.15;

import '../@openzeppelin/contracts/proxy/Clones.sol';
import './CommonGood.sol';

/// @notice Factory for Common Good processes with single executor
contract CommonGoodFactory {
  uint256 private constant SECONDS_IN_DAY = 86400;

  CommonGood private master;

  event CommonGoodCreated(
    address indexed initializer,
    address indexed newCommonGood,
    Metadata metadata,
    CommonGoodInitialization init
  );
  // error InvalidJudgeAddress();
  error NoMilestones();
  error TooManyMilestones(uint256 total);
  error ZeroAdminAddresses();
  error StartDateInThePast(uint256 currentTime, uint256 startDate);
  error MilestoneDurationMustBeBigger(
    uint milestoneIndex,
    uint256 currentValue,
    uint256 minValue
  );
  error MilestoneMinRaisedAmountMustBeBiggerThanPreviousAmount(
    uint milestoneIndex,
    uint256 currentValue,
    uint256 previousAmount
  );
  error MilestoneFundReleaseAmountMustBeLower(
    uint milestoneIndex,
    uint256 currentValue,
    uint256 belowAmount
  );

  /**
   * @notice Constructor for CommonGoodFactory contract
   * @param _master Master implementation for the Common Good
   */
  constructor(address payable _master) {
    master = CommonGood(_master);
  }

  /*
   */
  function createCommonGood(
    CommonGoodInitialization calldata initialization,
    Metadata calldata _created
  ) external {
    if (initialization.milestones.length == 0) {
      revert NoMilestones();
    } else if (initialization.milestones.length > 10) {
      revert TooManyMilestones(initialization.milestones.length);
    }
    // start date needs to be smaller than yesterday:
    if (initialization.startDate < block.timestamp - SECONDS_IN_DAY) {
      revert StartDateInThePast(block.timestamp, initialization.startDate);
    }
    if (initialization.adminAddresses.length == 0) {
      revert ZeroAdminAddresses();
    }

    uint256 nextStartDate = initialization.startDate;
    uint256 claimed;
    for (uint256 i = 0; i < initialization.milestones.length; i++) {
      // each milestone duration must be at least a day.
      if (initialization.milestones[i].duration < SECONDS_IN_DAY) {
        revert MilestoneDurationMustBeBigger(
          i,
          initialization.milestones[i].duration,
          SECONDS_IN_DAY
        );
      }
      if (
        i > 0 &&
        initialization.milestones[i].minRaisedAmount <=
        initialization.milestones[i - 1].minRaisedAmount
      ) {
        revert MilestoneMinRaisedAmountMustBeBiggerThanPreviousAmount(
          i,
          initialization.milestones[i - 1].minRaisedAmount,
          initialization.milestones[i].minRaisedAmount
        );
      }
      uint256 threshold = initialization.milestones[i].minRaisedAmount;// - claimed;
      if (
        initialization.milestones[i].fundReleaseAmount > 0 &&
        initialization.milestones[i].fundReleaseAmount >=
        threshold
      ) {
        revert MilestoneFundReleaseAmountMustBeLower(
          i,
          initialization.milestones[i].fundReleaseAmount,
          threshold
        );
      }
      nextStartDate += initialization.milestones[i].duration;
      claimed += initialization.milestones[i].fundReleaseAmount;
    }
    address proxy = Clones.clone(address(master));

    CommonGood(payable(proxy)).initialize(
      initialization.adminAddresses, /** address[] _adminAddresses, */
      // initialization.judgeAddress, /* address _judgeAddress */
      initialization.teamAddress, /* address _teamAddress */
      initialization.startDate, /* uint256 _startDate */
      nextStartDate, /* uint256 _lastMilestoneEndDate */
      initialization.milestones /* Milestone[] _milestones */
    );

    emit CommonGoodCreated(msg.sender, proxy, _created, initialization);
  }
}
