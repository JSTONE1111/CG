//// SPDX-License-Identifier: MIT
pragma solidity ^0.8.15;

import "../@openzeppelin/contracts/proxy/Clones.sol";
import "../@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "./CommonGood.sol";

struct MetadataPayload {
  bytes32 CID;
  string contents;
}

/// @notice Factory for Common Good processes with single executor
contract CommonGoodFactory {
  CommonGood private master;

  event CommonGoodCreated(address indexed initializer, address indexed newCommonGood, MetadataPayload created);
  error InvalidMinPledgeDueTime();
  error InvalidProcessDueTime();
  error InvalidJudgeAddress();

  /**
   * @notice Constructor for CommonGoodFactory contract
   * @param _master Master implementation for the Common Good
   */
  constructor(address _master) {
    master = CommonGood(_master);
  }

  /*
  * @param _judgeAddress The judge in the process
  * @param _minPledgeAmount Minimal pledge required to reach within a predefined time. If not reached the process is considered
      as failed and pledgers can withdraw their pledge
  * @param _fundingDueAt predefined time for the minimal pledge to be reached
  * @param _verdictDueAt Final time of the process. If this time is reached with no suceess of the executor,
      the process is considered as failed and pledgers can withdraw their pledge
  * @param _pledgeTokenAddress The pledge token in the process
  * @param _CID Identifier of the condition for process success, e.g. an IPFS content identifier
  */
  function createCommonGood(
    address _judgeAddress,
    address _operatorAddress,
    uint256 _minPledgeAmount,
    uint256 _fundingDueAt,
    uint256 _verdictDueAt,
    address _pledgeTokenAddress,
    MetadataPayload calldata _created
  ) external {
    // if (_judgeAddress == address(0)) {
    //   revert InvalidJudgeAddress();

    // }
    // if (_fundingDueAt <= block.timestamp + 86400 ) {
    //   revert InvalidMinPledgeDueTime();
    // }
    // if (_verdictDueAt <= _fundingDueAt + 86400) {
    //   revert InvalidProcessDueTime();
    // }

    address proxy = Clones.clone(address(master));
    CommonGood(proxy).initialize(
      _judgeAddress,
      _operatorAddress,
      _minPledgeAmount,
      _fundingDueAt,
      _verdictDueAt,
      _pledgeTokenAddress
    );

    emit CommonGoodCreated(msg.sender, proxy, _created);
  }
}
