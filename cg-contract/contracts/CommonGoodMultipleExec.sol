// SPDX-License-Identifier: MIT
pragma solidity ^0.8.2;

import '@openzeppelin/contracts/token/ERC20/ERC20.sol';
import '@openzeppelin/contracts/token/ERC20/IERC20.sol';
import "@openzeppelin/contracts/proxy/utils/Initializable.sol";
import './ExecutorToken.sol';

/// @notice Common Good process with single executor
contract CommonGoodMultipleExec is Initializable { 

    enum Status{PROCESS_ACTIVE, PROCESS_SUCCESS, PROCESS_FAILURE}

    Status public status; 
    mapping(address => ExecutorToken) public executors;
    address public winner;
    address public judge;
    uint public processDueTime;
    uint public minPledge;
    uint public minPledgeDueTime;
    mapping(address => uint) public pledges;
    IERC20 public pledgeToken;
    uint public totalPledge;

    uint constant EXECUTOR_TOKENS_AMOUNT = 1e24;

    event Pledge(address indexed from, uint amount);
    event Success(address winner);
    event TimeOutProcess(uint time);
    event TimeOutMinPledge(uint time, uint totalPledge);
    event WithrawPledge(address indexed supporter, uint amount);
    event Redeem(address indexed redeemer, uint executorTokensAmount, uint gain);
    event ExecutorJoin(address executor);

    /**
    * @param _judge The judge in the process
    * @param _processDueTime Final time of the process. If this time is reached with no suceess of the executor, 
       the process is considered as failed and pledgers can withraw their pledge
    * @param _minPledge Minimal pledge required to reach within a predefined time. If not reached the process is considered 
       as failed and pledgers can withraw their pledge
    * @param _minPledgeDueTime predefined time for the minimal pledge to be reached
    * @param _pledgeToken The pledge token in the process
    */
    function initialize(
        address _judge,
        uint _processDueTime,
        uint _minPledge,
        uint _minPledgeDueTime,
        IERC20 _pledgeToken 
        )
        public initializer
    { 
        judge = _judge;
        processDueTime = _processDueTime;
        minPledge = _minPledge;
        minPledgeDueTime = _minPledgeDueTime;
        pledgeToken = _pledgeToken;
        status = Status.PROCESS_ACTIVE;
    }

    /**
    * @notice Signs up the caller as an executor in the process
    * @param _name Name for the executor token which will be created
    * @param _symbol Symbol for the executor token which will be created
    */
    function executorJoin(string calldata _name, string calldata _symbol) public{
        require(status == Status.PROCESS_ACTIVE);
        executors[msg.sender] = new ExecutorToken(EXECUTOR_TOKENS_AMOUNT, msg.sender, _name, _symbol);
        emit ExecutorJoin(msg.sender);
    }

    /**
    * @notice Called by the judge to decide that an executor succeeded. Allowed only after minimal pledge time and amount have
    *  been reached and before process timeout.
    * @param _winner The address of the executor who has succeeded completing the process goal
    */
    function judgeSuccess(address _winner) public 
    {
        require(msg.sender == judge, "Only judge");
        if (timeOutMinPledge()){
            revert("Minimal pledge timeout");
        }
        else if (timeOutProcess()){
            revert("Process timeout");
        }
        require(block.timestamp > minPledgeDueTime, "Only after minimal pledge time");
        require(address(executors[_winner]) != address(0), "Only signed executors");

        winner = _winner;
        status = Status.PROCESS_SUCCESS;
        emit Success(winner);
    }

    /**
    * @notice Contribute a pledge for the process. Allowed while the process has not timeout or has been finalized by the judge
    * @param amount The amount of tokens to pledge
    * @dev An approve of the ERC20 token is required before calling this function  
    */
    function pledge(uint amount) public  {
        if (status != Status.PROCESS_ACTIVE || timeOutMinPledge() || timeOutProcess()){
            revert("Pledge window is closed");
        }

        pledgeToken.transferFrom(msg.sender, address(this), amount);
        totalPledge += amount;
        pledges[msg.sender] += amount;
        emit Pledge(msg.sender, amount);
    }


    /**
    * @notice Withraw pledge in case the process has failed
    */
    function withrawPledge() public 
    {
        uint pledgeAmount = pledges[msg.sender];
        require(pledgeAmount > 0, "Only pledgers");
        if (status == Status.PROCESS_FAILURE ||
            timeOutMinPledge() || 
            timeOutProcess())
        {
            pledges[msg.sender] = 0; 
            pledgeToken.transfer(msg.sender, pledgeAmount);
            totalPledge -= pledgeAmount;
            emit WithrawPledge(msg.sender, pledgeAmount);
        }
        else{
            revert("withraw not allowed currently");
        }
    }

    /**
    * @notice redeem executor tokens against the pledge tokens, in case of executor success
    */
    function redeem(uint executorTokensAmount) public  {
        require(status == Status.PROCESS_SUCCESS, 'Can only redeem when success');
        executors[winner].transferFrom(msg.sender, address(this), executorTokensAmount);
        uint gain = executorTokensAmount * totalPledge / EXECUTOR_TOKENS_AMOUNT;
        pledgeToken.transfer(msg.sender, gain);
        emit Redeem(msg.sender, executorTokensAmount, gain); 
    }

    /**
    * @notice check if process timeout was reached without success
    */
    function timeOutProcess() public returns(bool){
        if ((status == Status.PROCESS_ACTIVE)  && (processDueTime < block.timestamp)){
            emit TimeOutProcess(block.timestamp); 
            status = Status.PROCESS_FAILURE;
            return true;
        }
        return false;
    }

    /**
    * @notice check if minimal pledge amount was not reached within the predefined time
    */
    function timeOutMinPledge() public returns(bool){
        if ((status == Status.PROCESS_ACTIVE) && minPledgeDueTime < block.timestamp && totalPledge < minPledge){
            emit TimeOutMinPledge(block.timestamp, totalPledge); 
            status = Status.PROCESS_FAILURE;
            return true;
        }
        return false;
    }
}