//// SPDX-License-Identifier: MIT
pragma solidity ^0.8.15;

import '../@openzeppelin/contracts/proxy/utils/Initializable.sol';
import '../@openzeppelin/contracts/security/ReentrancyGuard.sol';
import '../@openzeppelin/contracts/utils/Address.sol';
// import "../@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import './structs/CommonGoodStructs.sol';

import './libraries/PRBMath.sol';

enum Status {
  ACTIVE,
  FAILED,
  SUCCEEDED
}

contract CommonGood is Initializable, ReentrancyGuard {
  string constant FROM_RECEIVE = 'from receive';
  // bool constant ACCEPTS_ERC20 = false;
  // using SafeERC20 for IERC20;
  uint256 public currentMilestoneStartDate;
  uint256 public lastMilestoneEndDate;
  Status public status;

  // modification: tbd timelock controller
  // uint256 modificationExitDuration;
  // uint256 lastModified;
  // event MilestoneUpdated(uint indexed index, Milestone current, Milestone previous);
  // event MilestoneMetadataUpdated(uint indexed index, Metadata metadata);

  // access: tbd access controller
  // address public judgeAddress;
  address[] public adminAddresses;
  address public teamAddress;

  mapping(uint256 => Milestone) public milestones;
  uint256 public balance;
  uint256 public claimableAmount;
  uint256 public claimed;
  mapping(address => uint256) public pledges;

  event Pledge(address indexed from, uint256 amount, string comment);
  event WithdrawPledge(address indexed supporter, uint256 amount);
  event NextMilestoneStarted(Milestone previous, Milestone current);
  event ProjectSucceededFundraising(Milestone milestone, uint256 raised);
  event ProjectFailedFundraising(
    Milestone currentMilestone,
    uint256 totalRaisedAmount
  );
  // event ProjectFailedByJudge(
  //   Milestone milestone,
  //   uint256 totalRaisedAmount,
  //   string comment
  // );
  event Claimed(uint256 amount, address indexed by);
  event MetadataUpdated(
    address indexed by,
    bytes32 indexed cid,
    string contents
  );
  event Announcement(address indexed by, bytes32 indexed cid, string message);

  error MilestoneNotFound(uint256 index);
  error MilestonesEnded(uint256 raisedAmount);
  error MilestoneUpdateTypeMismatch();
  error InitializationStartDate(uint256 proposedDate);
  error NotAdmin();
  error NotTeam();
  // error NotJudge();
  error NotPledger();
  error CommonGoodContractMustBeActive();
  error OnlyFailedProject();
  error NoNextMilestone(uint256 nextStartDate);
  error ProjectInactive();
  error PledgeAmountMustBeGreaterThan_0();
  error InsufficientBalance();
  error FailedPledgeTransfer();
  error NoClaimableAmount();
  // error NotAcceptingERC20();

  function initialize(
    address[] memory _adminAddresses,
    // address _judgeAddress,
    address _teamAddress,
    uint256 _startDate,
    uint256 _lastMilestoneEndDate,
    Milestone[] calldata _milestones
  ) public initializer {
    // modificationExitDuration = data.modificationExitDuration;
    // lastModified = 0;

    status = Status.ACTIVE;

    adminAddresses = _adminAddresses;
    // judgeAddress = _judgeAddress;
    teamAddress = _teamAddress;
    currentMilestoneStartDate = _startDate;
    lastMilestoneEndDate = _lastMilestoneEndDate;
    for (uint256 i = 0; i < _milestones.length; i++) {
      milestones[_startDate] = _milestones[i];
      _startDate += _milestones[i].duration;
    }
  }

  modifier isAdmin() {
    bool found = false;
    for (uint256 i = 0; i < adminAddresses.length; i++) {
      found = adminAddresses[i] == msg.sender;
      if (found) {
        break;
      }
    }
    if (!found) revert NotAdmin();
    _;
  }

  modifier isTeam() {
    if (msg.sender != teamAddress) revert NotTeam();
    _;
  }

  // modifier isJudge() {
  //   if (msg.sender != judgeAddress) revert NotJudge();
  //   _;
  // }

  modifier isActive() {
    Milestone memory milestone = getCurrentMilestone();
    if (status != Status.ACTIVE) {
      revert CommonGoodContractMustBeActive();
    }
    _;
  }
  modifier projectFailed() {
    Milestone memory milestone = getCurrentMilestone();
    if (status != Status.FAILED) {
      revert OnlyFailedProject();
    }
    _;
  }

  modifier hasClaimableAmount() {
    Milestone memory milestone = getCurrentMilestone();
    if (claimableAmount == 0) {
      revert NoClaimableAmount();
    }
    _;
  }

  modifier pledgableAmount(uint256 amount) {
    if (amount == 0) revert PledgeAmountMustBeGreaterThan_0();
    _;
  }

  modifier isPledger() {
    if (pledges[msg.sender] == 0) {
      revert NotPledger();
    }
    _;
  }

  modifier sufficientBalance(uint256 amount) {
    if (address(msg.sender).balance < amount) revert InsufficientBalance();
    _;
  }

  // modifier acceptsERC20() {
  //   if (!ACCEPTS_ERC20) revert NotAcceptingERC20();
  //   _;
  // }

  // modifier validMilestoneUpdate(uint _index, Milestone memory _milestone) {
  //   if(_index >= milestones.length) revert MilestoneNotFound(_index);
  //   Milestone storage current = milestones[_index];
  //   // not allow change of type of milestone:
  //   if (current.amount == 0) {
  //       if(_milestone.amount != 0) revert MilestoneUpdateTypeMismatch();
  //   } else {
  //       if(_milestone.amount == 0) revert MilestoneUpdateTypeMismatch();
  //   }
  //   _;
  // }

  function getCurrentMilestone()
    public
    returns (Milestone memory currentMilestone)
  {
    currentMilestone = milestones[currentMilestoneStartDate];

    if (block.timestamp < lastMilestoneEndDate || status == Status.ACTIVE) {
      Milestone memory previousMilestone = currentMilestone;
      // needs to ff to current milestone:
      uint256 totalRaisedAmount = getTotalRaisedAmount();
      while (
        block.timestamp >
        currentMilestoneStartDate + currentMilestone.duration &&
        status == Status.ACTIVE
      ) {
        if (totalRaisedAmount >= currentMilestone.minRaisedAmount) {
          if (
            lastMilestoneEndDate ==
            currentMilestoneStartDate + currentMilestone.duration
          ) {
            status = Status.SUCCEEDED;
            claimableAmount += balance;
            balance = 0;
            emit ProjectSucceededFundraising(
              currentMilestone,
              totalRaisedAmount
            );
          } else {
            currentMilestoneStartDate += currentMilestone.duration;
            currentMilestone = milestones[currentMilestoneStartDate];
            claimableAmount += previousMilestone.fundReleaseAmount;
            balance -= previousMilestone.fundReleaseAmount;
            if (block.timestamp >= currentMilestoneStartDate) {
              emit NextMilestoneStarted(previousMilestone, currentMilestone);
            }
          }
        } else {
          status = Status.FAILED;
          emit ProjectFailedFundraising(currentMilestone, totalRaisedAmount);
        }
      }
    }
    return currentMilestone;
  }

  function getMilestoneIndex() public view returns (uint256 milestoneIndex) {
    milestoneIndex = milestones[currentMilestoneStartDate].index;
  }

  function getTotalRaisedAmount()
    public
    view
    returns (uint256 totalRaisedAmount)
  {
    totalRaisedAmount = balance + claimed + claimableAmount;
  }

  // function judgeReject(string calldata comment) public isJudge isActive {
  //   status = Status.FAILED;
  //   uint256 totalRaisedAmount = getTotalRaisedAmount();
  //   emit ProjectFailedByJudge(getCurrentMilestone(), totalRaisedAmount, comment);
  // }

  receive() external payable {
    if (msg.value > 0) {
      balance += msg.value;
      pledges[msg.sender] += msg.value;
      emit Pledge(msg.sender, msg.value, FROM_RECEIVE);
    }
  }

  function pledge(string calldata comment)
    external
    payable
    isActive
    pledgableAmount(msg.value)
    nonReentrant
  {
    balance += msg.value;
    pledges[msg.sender] += msg.value;
    emit Pledge(msg.sender, msg.value, comment);
  }

  // Suppose ERC20 token is used for pledging.
  // function pledge(
  //     uint256 amount,
  //     address asset,
  //     string calldata comment
  // ) external payable acceptsErc20 isActive pledgableAmount(amount) nonReentrant {
  //     if (asset != address(0)) {
  //         IERC20(asset).safeTransferFrom(msg.sender, address(this), amount);
  //     }
  // }


  function withdrawPledge()
    external
    payable
    projectFailed
    isPledger
    nonReentrant
  {
    uint256 amount = pledges[msg.sender];
    if (claimed != 0 || claimableAmount != 0) {
      uint256 totalRaisedAmount = getTotalRaisedAmount();
      amount = PRBMath.mulDiv(amount, balance, totalRaisedAmount);
    }
    pledges[msg.sender] = 0;
    balance -= amount;
    (bool success, ) = address(msg.sender).call{value: amount}('');
    if (!success) {
      balance += amount;
      pledges[msg.sender] = amount;
    } else {
      emit WithdrawPledge(msg.sender, amount);
    }
  }

  function claim() external payable isTeam hasClaimableAmount nonReentrant {
    uint256 amount = claimableAmount;
    claimableAmount = 0;
    (bool success, ) = address(msg.sender).call{value: amount}('');
    if (!success) {
      claimableAmount = amount;
    } else {
      claimed += amount;
      emit Claimed(amount, teamAddress);
    }
  }

  /**
    @notice
    Allows a project admin to declare the project's metadata content id.

    @dev
    Only a project's admin can set its metadata.

    @param _cid The bytes32 encoeded IPFS address for new metadata of the proejct.
    @param _contents The String of the new JSON file.
  */
  function setMetadata(bytes32 _cid, string calldata _contents)
    external
    isAdmin
  {
    emit MetadataUpdated(msg.sender, _cid, _contents);
  }

  /**
    @notice
    Allows a project admin to broadcast announcements.

    @dev
    Only a project's admin can set its metadata.

    @param _cid The bytes32 encoeded IPFS address for new metadata of the proejct.
    @param _message The String of the new message.
  */
  function announce(bytes32 _cid, string calldata _message) external isAdmin {
    emit Announcement(msg.sender, _cid, _message);
  }
}
