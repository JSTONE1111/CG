//// SPDX-License-Identifier: MIT
pragma solidity ^0.8.15;

/*
  * @param duration time in which the milestone is active
  * @param totalRaisedAmount the total accumulated amount that was raised since the first milestone
  * @param fundReleaseAmount the amount that can be claimed (by the team) at the end of successful milestone
 */
struct Milestone {
  uint index;
  uint256 duration;
  uint256 minRaisedAmount;
  uint256 fundReleaseAmount;
  bytes32 CID;
}

/*
  * @param judgeAddress The judge address can fail the project.
  * @param teamAddress The team address claims amount.
  * @param adminAddresses The multiple admin address update metadata and make announcements.
*/
struct CommonGoodInitialization {
    // uint256 modificationExitDuration;
    // uint256 startDate;
    // address judgeAddress;
    address[] adminAddresses;
    address teamAddress;
    uint256 startDate;
    Milestone[] milestones;
}

struct Metadata {
    string contents;
    bytes32 CID;
}
