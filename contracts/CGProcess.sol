// SPDX-License-Identifier: MIT
pragma solidity ^0.8.2;

import '@openzeppelin/contracts/token/ERC20/ERC20.sol';
import '@openzeppelin/contracts/token/ERC20/IERC20.sol';
import './ExecutorToken.sol';


contract CGProcess{

    uint status; 
    mapping (address => ExecutorToken) public executors;
    bytes32 public minPledgeConditionId;
    bytes32 public finalConditionId;
    address winner;
    mapping(address => uint) public pledges;
    IERC20 public pledgeToken;
    uint public totalPledge;

    uint constant BOOL_SINGLE_EXECUTOR = 1;
    uint constant BOOL_MIN_PLEDGE_TIMEOUT = 2;
    uint constant BOOL_JUDGE_TIMEOUT = 4;
    uint constant BOOL_JUDGED = 8;
    uint constant BOOL_FINALIZED = 16;

    event Pledge(address indexed from, uint amount);
    event FinalJudge(address winner);
    event TimeOutFinal(uint time);
    event TimeOutMinPledge(uint time, uint totalPledge);
    event WithrawPledge(address indexed supporter, uint amount);
    event Redeem(address indexed redeemer, uint executorTokensAmount, uint gain);

    constructor(bytes32 _minPledgeConditionId, 
        bytes32 _finalConditionId,
        IERC20 _pledgeToken, 
        bool singleExecutor,
        address executor,
        string memory executorName,
        string memory executorSymbol)
    { 
        minPledgeConditionId = _minPledgeConditionId;
        finalConditionId = _finalConditionId;
        pledgeToken = _pledgeToken;
        if (singleExecutor){
            ExecutorToken executorToken = new ExecutorToken(1e24, executor, executorName, executorSymbol);
            executors[msg.sender] = executorToken;
            status |= BOOL_SINGLE_EXECUTOR;
        }
    }


    function executorJoin(string memory name, string memory symbol) public {
        if (status & BOOL_SINGLE_EXECUTOR == BOOL_SINGLE_EXECUTOR){
            revert("Predefined executor");
        }
        ExecutorToken executorToken = new ExecutorToken(1e24, msg.sender, name, symbol);
        executors[msg.sender] = executorToken;
    }


    function judgeFinalCondition(bytes32 conditionData, 
        uint executioonTime, 
        uint judgeTime, 
        address _winner,
        uint minPledge, 
        uint dueTimePledge
        ) 
        public
    {
        require(keccak256(abi.encodePacked(conditionData, msg.sender, executioonTime, judgeTime)) == finalConditionId, "Incorrect Condition");
        require(keccak256(abi.encodePacked(minPledge, dueTimePledge)) == minPledgeConditionId, "Incorrect parameters");
        require(executioonTime + judgeTime > block.timestamp && block.timestamp > dueTimePledge, "Time is up or already finalized");
        require(((status & BOOL_FINALIZED) == 0), "Already finalized");
        require(address(executors[_winner]) != address(0), "Only signed executor");
        if (timeOutMinPledgeCondition(minPledge, dueTimePledge)){
            revert("Min pledge not reached");
        }
        winner = _winner;
        status |= (BOOL_JUDGED | BOOL_FINALIZED);
        emit FinalJudge(winner);
    }


    function pledge(uint amount) public {
        pledgeToken.transferFrom(msg.sender, address(this), amount);
        totalPledge += amount;
        pledges[msg.sender] += amount;
        emit Pledge(msg.sender, amount);
    }

    
    function timeOutFinalCondition(bytes32 conditionData, uint dueTime, address judge) public returns(bool){
        require(keccak256(abi.encodePacked(conditionData, judge, dueTime)) == finalConditionId);
        if ((status & BOOL_JUDGE_TIMEOUT != 0)){
            return true;
        }
        else if ((status & BOOL_JUDGED == 0) && dueTime < block.timestamp){
            status |= (BOOL_FINALIZED | BOOL_JUDGE_TIMEOUT);
            emit TimeOutFinal(block.timestamp); 
            return true;
        }
        return false;
    }


    function timeOutMinPledgeCondition(uint minPledge, uint dueTime) public returns(bool){
        require(keccak256(abi.encodePacked(minPledge, dueTime)) == minPledgeConditionId);
        if ((status & BOOL_MIN_PLEDGE_TIMEOUT) != 0){
            return true;
        }
        else if (dueTime < block.timestamp && totalPledge < minPledge){
            status |= (BOOL_FINALIZED | BOOL_MIN_PLEDGE_TIMEOUT);
            emit TimeOutMinPledge(block.timestamp, totalPledge); 
            return true;
        }
        return false;
    }


    function withrawPledge(bytes32 conditionData, uint minPledge, uint dueTime, address judge) public{
        uint pledgeAmount = pledges[msg.sender];
        require(pledgeAmount > 0, "don't have pledge");
        if (((status & BOOL_FINALIZED != 0) && (winner == address(0))) ||
            timeOutMinPledgeCondition(minPledge, dueTime) || 
            timeOutFinalCondition(conditionData, dueTime, judge))
        {
            pledges[msg.sender] = 0; 
            pledgeToken.transfer(msg.sender, pledgeAmount);
            emit WithrawPledge(msg.sender, pledgeAmount);
        }
    }

    
    function redeem(uint executorTokensAmount, uint minPledge, uint dueTime) public{
        require(keccak256(abi.encodePacked(minPledge, dueTime)) == minPledgeConditionId, "Incorrect parameters");
        require(winner != address(0), 'can only redeem when Successs');
        executors[winner].transferFrom(msg.sender, address(this), executorTokensAmount);
        uint gain = executorTokensAmount * totalPledge / 1e24;
        pledgeToken.transfer(msg.sender, gain);
        emit Redeem(msg.sender, executorTokensAmount, gain); 
    }

}