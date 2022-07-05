// SPDX-License-Identifier: MIT
pragma solidity ^0.8.15;

import "../@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "../@openzeppelin/contracts/proxy/utils/Initializable.sol";

/// @notice Common Good process
contract CommonGood is Initializable {
  enum Status {
    FUND_RAISING,
      FUND_RAISING_TIMED_OUT,
    JUDGE_EVALUATION,
      JUDGE_EVALUATION_TIMED_OUT,
      JUDGE_FAILED_PROJECT,
    JUDGE_APPROVED,
      FUNDS_CLAIMED
  }

  Status public status;
  address public judgeAddress;
  address public operatorAddress;
  address public winner;
  uint256 public verdictDueAt;
  uint256 public minPledgeAmount;
  uint256 public fundingDueAt;
  mapping(address => uint256) public pledges;
  IERC20 public pledgeToken;
  uint256 public totalPledge;
  bool public claiming;

  event Pledge(address indexed from, uint256 amount, string comment);
  event WithdrawPledge(address indexed supporter, uint256 amount);
  event JudgeVerdict(address indexed winner, string comment);

  event JudgeEvaluationTimedOut();
  event FundRaisingTimedOut(uint256 totalPledge);
  event FundRaisingCompleted(uint256 totalPledge);
  event Claimed(address indexed by, uint256 amount);
  event MetadataUpdated(bytes32 indexed cid, string contents);
  event Announcement(bytes32 indexed cid, string message);

  error WithdrawNotAllowedCurrently();
  error FundRaising();
  error FundRaisingFailed();
  error FundsClaimedAlready();
  error JudgeEvaluating();
  error JudgeEvaluatingTimedOut();
  error JudgeFailedProject();
  error JudgeApprovedProject();
  error OnlyOneClaimAtATime();
  error OnlyWinnerCanClaimFunds();
  error OnlyJudge();
  error OnlyPledgers();
  error OnlyOperator();

  /*
    * @param _judgeAddress The judge in the process
    * @param _minPledgeAmount Minimal pledge required to reach within a predefined time. If not reached the process is considered
        as failed and pledgers can withdraw their pledge
    * @param _fundingDueAt predefined time for the minimal pledge to be reached
    * @param _verdictDueAt Final time of the process. If this time is reached with no suceess of the executor,
        the process is considered as failed and pledgers can withdraw their pledge
    * @param _pledgeTokenAddress The pledge token in the process
    */

  function initialize(
    address _judgeAddress,
    address _operatorAddress,
    uint256 _minPledgeAmount,
    uint256 _fundingDueAt,
    uint256 _verdictDueAt,
    address _pledgeTokenAddress
  ) public initializer {
    judgeAddress = _judgeAddress;
    operatorAddress = _operatorAddress;
    minPledgeAmount = _minPledgeAmount;
    fundingDueAt = _fundingDueAt;
    verdictDueAt = _verdictDueAt;
    pledgeToken = IERC20(_pledgeTokenAddress);
    status = Status.FUND_RAISING;
    claiming = false;
  }

  /**
   * @notice Called by the judge to decide that an executor succeeded. Allowed only after minimal pledge time and amount have
   *  been reached and before process timeout.
   */
  function judgeVerdict(address winnerAddress, string calldata comment) public {
    updateStatus();
    if (status == Status.FUND_RAISING) revert FundRaising();
    if (status == Status.FUND_RAISING_TIMED_OUT) revert FundRaisingFailed();
    if (status == Status.FUNDS_CLAIMED) revert FundsClaimedAlready();
    if(msg.sender == judgeAddress) revert OnlyJudge();
    winner = winnerAddress;
    if (winner == address(0)) {
      status = Status.JUDGE_FAILED_PROJECT;
    } else {
      status = Status.JUDGE_APPROVED;
    }
    emit JudgeVerdict(winner,comment);
  }

  function claim() public payable {
    updateStatus();
    if(status == Status.JUDGE_APPROVED) {
      if (status == Status.FUND_RAISING) revert FundRaising();
      if (status == Status.FUND_RAISING_TIMED_OUT) revert FundRaisingFailed();
      if (status == Status.JUDGE_FAILED_PROJECT) revert JudgeFailedProject();
      if (status == Status.FUNDS_CLAIMED) revert FundsClaimedAlready();
    }
    if(msg.sender != winner) revert OnlyWinnerCanClaimFunds();
    if(claiming) revert OnlyOneClaimAtATime();
    claiming = true;
    uint256 totalPledgeTemp = totalPledge;
    totalPledge = 0;
    pledgeToken.transfer(winner, totalPledgeTemp);
    claiming = false;
    status = Status.FUNDS_CLAIMED;
    emit Claimed(winner, totalPledgeTemp);
  }

  /**
   * @notice Contribute a pledge for the process. Allowed while the process has not timed out or has been finalized by the judgeAddress
   * @param amount The amount of tokens to pledge
   * @dev An approve of the ERC20 token is required before calling this function
   */
  function pledge(uint256 amount, string calldata comment) public payable {
    updateStatus();
    if (status != Status.FUND_RAISING) {
      if (status == Status.FUND_RAISING_TIMED_OUT) revert FundRaisingFailed();
      if (status == Status.JUDGE_EVALUATION) revert JudgeEvaluating();
      if (status == Status.JUDGE_FAILED_PROJECT) revert JudgeFailedProject();
      if (status == Status.JUDGE_EVALUATION_TIMED_OUT) revert JudgeEvaluatingTimedOut();
      if (status == Status.JUDGE_APPROVED) revert JudgeApprovedProject();
      if (status == Status.FUNDS_CLAIMED) revert FundsClaimedAlready();
    }
    pledgeToken.transferFrom(msg.sender, address(this), amount);
    totalPledge += amount;
    pledges[msg.sender] += amount;
    emit Pledge(msg.sender, amount, comment);
  }

  /**
   * @notice Withdraw pledge in case the process has failed
   */
  function withdrawPledge() public {
    updateStatus();
    if (status == Status.JUDGE_EVALUATION) revert JudgeEvaluating();
    if (status == Status.JUDGE_APPROVED) revert JudgeApprovedProject();
    if (status == Status.FUNDS_CLAIMED) revert FundsClaimedAlready();
    uint256 pledgeAmount = pledges[msg.sender];
    if(pledgeAmount == 0) revert OnlyPledgers();
    pledges[msg.sender] = 0;
    totalPledge -= pledgeAmount;
    pledgeToken.transfer(msg.sender, pledgeAmount);
    emit WithdrawPledge(msg.sender, pledgeAmount);
  }

  /**
    @notice
    Allows a project operator to declare the project's metadata content id.

    @dev
    Only a project's owner or operator can set its metadata.

    @param _cid The bytes32 encoeded IPFS address for new metadata of the proejct.
    @param _contents The String of the new JSON file.
  */
  function setMetadata(bytes32 _cid, string calldata _contents) external {
    if(msg.sender != operatorAddress) revert OnlyOperator();
    emit MetadataUpdated(_cid, _contents);
  }

 /**
    @notice
    Allows a project operator to broadcast announcements.

    @dev
    Only a project's owner or operator can set its metadata.

    @param _cid The bytes32 encoeded IPFS address for new metadata of the proejct.
    @param _message The String of the new message.
  */
  function announce(bytes32 _cid, string calldata _message) external {
    if(msg.sender != operatorAddress) revert OnlyOperator();
    emit Announcement(_cid, _message);
  }


  function updateStatus() internal {
    if (status == Status.FUND_RAISING) {
      if (fundingDueAt > block.timestamp) {
        return;
      }
      if (totalPledge < minPledgeAmount) {
        status = Status.FUND_RAISING_TIMED_OUT;
        emit FundRaisingTimedOut(totalPledge);
        return;
      }
      if (verdictDueAt > block.timestamp) {
        status = Status.JUDGE_EVALUATION;
        emit FundRaisingCompleted(totalPledge);
        return;
      }
      status = Status.JUDGE_EVALUATION_TIMED_OUT;
      return;
    }
    if (status == Status.JUDGE_EVALUATION) {
      if(verdictDueAt < block.timestamp) {
        return;
      }
      status = Status.JUDGE_EVALUATION_TIMED_OUT;
      emit JudgeEvaluationTimedOut();
      return;
    }
  }
}
