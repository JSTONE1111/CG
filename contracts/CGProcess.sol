// SPDX-License-Identifier: MIT
pragma solidity ^0.8.2;

import '@openzeppelin/contracts/token/ERC20/ERC20.sol';
import '@openzeppelin/contracts/token/ERC20/IERC20.sol';
import './ExecutorToken.sol';


contract CGProcess{

    struct Executor{
        ExecutorToken executorToken;
        uint signalTime;
    }

    uint status; 
    mapping (address => Executor) public executors;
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
    event FinalJudge(address executor, bool success);
    event TimeOutFinal(uint time);
    event TimeOutMinPledge(uint time, uint totalPledge);
    event WithrawPledge(address indexed supporter, uint amount);
    event Redeem(address indexed redeemer, uint executorTokensAmount, uint gain);
    event SuccessSignal(address executor, uint time);
    event WithrawExecutorFee(address executor, uint time);
    event Test(bytes32 id1, bytes32 id2);

    constructor(bytes32 _minPledgeConditionId, 
        bytes32 _finalConditionId,
        IERC20 _pledgeToken, 
        bool singleExecutor,
        address executor,
        string memory executorName,
        string memory executorSymbol
        )
    { 
        minPledgeConditionId = _minPledgeConditionId;
        finalConditionId = _finalConditionId;
        pledgeToken = _pledgeToken;
        if (singleExecutor){
            Executor memory newExecutor;
            newExecutor.executorToken = new ExecutorToken(1e24, executor, executorName, executorSymbol);
            executors[msg.sender] = newExecutor;
            status |= BOOL_SINGLE_EXECUTOR;
        }
    }

    function testHash(bytes32 conditionData, 
        address judge, 
        uint executionTime, 
        uint judgeTime, 
        uint judgeFee,
        uint minPledge, 
        uint dueTimePledge
        )
        public
        view
        {
            require(keccak256(abi.encodePacked(conditionData, judge, executionTime, judgeTime, judgeFee)) == finalConditionId, "Incorrect parameters1");
            require(keccak256(abi.encodePacked(minPledge, dueTimePledge)) == minPledgeConditionId, "Incorrect parameters2");
        }


    function executorJoin(string memory name, string memory symbol) public {
        if (status & BOOL_SINGLE_EXECUTOR != 0){
            revert("Predefined executor");
        }
        Executor memory newExecutor;
        newExecutor.executorToken = new ExecutorToken(1e24, msg.sender, name, symbol);
        executors[msg.sender] = newExecutor;
    }


    function judgeFinalCondition(
        bytes32 conditionData, 
        uint executioonTime, 
        uint judgeTime, 
        uint judgeFee,
        uint minPledge, 
        uint dueTimePledge,
        address judgedExecutor,
        bool success
        ) 
        public
    {
        require(keccak256(abi.encodePacked(conditionData, msg.sender, executioonTime, judgeTime, judgeFee)) == finalConditionId, "Incorrect Condition");
        require(keccak256(abi.encodePacked(minPledge, dueTimePledge)) == minPledgeConditionId, "Incorrect parameters");
        require(((status & BOOL_FINALIZED) == 0), "Already finalized");
        require(block.timestamp > executors[judgedExecutor].signalTime && block.timestamp < executors[judgedExecutor].signalTime + judgeTime, "judge period is over");
        if (timeOutMinPledgeCondition(minPledge, dueTimePledge)){
            revert("Min pledge not reached");
        }

        pledgeToken.transfer(msg.sender, judgeFee);
        if (!success){
            executors[judgedExecutor].signalTime = 0;
        }
        else{
            pledgeToken.transfer(judgedExecutor, judgeFee);
            totalPledge -= judgeFee;
            winner = judgedExecutor;
            status |= (BOOL_JUDGED | BOOL_FINALIZED);
        }
        emit FinalJudge(judgedExecutor, success);
    }


    function pledge(uint amount) public {
        pledgeToken.transferFrom(msg.sender, address(this), amount);
        totalPledge += amount;
        pledges[msg.sender] += amount;
        emit Pledge(msg.sender, amount);
    }

    
    function timeOutFinalCondition(bytes32 conditionData, address judge, uint executionTime, uint judgeTime, uint judgeFee) public returns(bool){
        require(keccak256(abi.encodePacked(conditionData, judge, executionTime, judgeTime, judgeFee)) == finalConditionId);
        if ((status & BOOL_JUDGE_TIMEOUT != 0)){
            return true;
        }
        else if ((status & BOOL_JUDGED == 0) && ((executionTime + judgeTime) < block.timestamp)){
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


    function withrawPledge(bytes32 conditionData, 
        address judge, 
        uint executionTime, 
        uint judgeTime, 
        uint judgeFee, 
        uint minPledge, 
        uint dueTimeMinPledge) 
        public
    {
        uint pledgeAmount = pledges[msg.sender];
        require(pledgeAmount > 0, "don't have pledge");
        if (((status & BOOL_FINALIZED != 0) && (winner == address(0))) ||
            timeOutMinPledgeCondition(minPledge, dueTimeMinPledge) || 
            timeOutFinalCondition(conditionData, judge, executionTime, judgeTime, judgeFee))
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

    
    function redeem(uint executorTokensAmount) public{
        require(winner != address(0), 'can only redeem when Successs');
        executors[winner].executorToken.transferFrom(msg.sender, address(this), executorTokensAmount);
        uint gain = executorTokensAmount * totalPledge / 1e24;
        pledgeToken.transfer(msg.sender, gain);
        emit Redeem(msg.sender, executorTokensAmount, gain); 
    }

    function signalSuccess(
        bytes32 conditionData, 
        address judge, 
        uint executionTime, 
        uint judgeTime, 
        uint judgeFee,
        uint minPledge, 
        uint dueTimePledge)
        public
    {
        require(keccak256(abi.encodePacked(conditionData, judge, executionTime, judgeTime, judgeFee)) == finalConditionId);
        require(keccak256(abi.encodePacked(minPledge, dueTimePledge)) == minPledgeConditionId, "Incorrect parameters");
        require(block.timestamp < executionTime, "Execution time is over");
        require(block.timestamp > dueTimePledge, "Signal allowed after min pledge time");
        if (address(executors[msg.sender].executorToken) == address(0)){
            revert("Only signed executors");
        } 
        else if (executors[msg.sender].signalTime != 0){
            executors[msg.sender].signalTime = block.timestamp;
            emit SuccessSignal(msg.sender, block.timestamp);
        }
        else{
            pledgeToken.transferFrom(msg.sender, address(this), judgeFee);
            executors[msg.sender].signalTime = block.timestamp;
            emit SuccessSignal(msg.sender, block.timestamp);
        }
    }

    function withrawExecutorFee(
        bytes32 conditionData, 
        address judge, 
        uint executionTime, 
        uint judgeTime, 
        uint judgeFee)
        public
    {
        require(keccak256(abi.encodePacked(conditionData, judge, executionTime, judgeTime, judgeFee)) == finalConditionId);
        uint signalTimeExecutor = executors[msg.sender].signalTime;
        if (signalTimeExecutor == 0){
            revert("Success not signaled");
        }
        else if (signalTimeExecutor + judgeTime > block.timestamp){
            revert("Judge time not over");
        }
        executors[msg.sender].signalTime = 0;
        pledgeToken.transfer(msg.sender, judgeFee);
        emit WithrawExecutorFee(msg.sender, block.timestamp);
    }
}