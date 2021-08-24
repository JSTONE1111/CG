// SPDX-License-Identifier: MIT
pragma solidity ^0.8.2;

import '@openzeppelin/contracts/token/ERC20/IERC20.sol';

interface ICommonGood { 

    /**
     * @notice initialise the CommonGood Process
     *
     * @param _minPledgeConditionId the condition data ID of the final condition
     * @param _finalConditionId execution time in the CommonGood process
     * @param _pledgeToken judge time in the CommonGood process - time duration for the judge after executor signals success.
     * @param singleExecutor the fee that the judge receives for every judgement made
     * @param executor minimal pledge in the CommonGood process
     * @param executorName due time for the minimal pledge, after which, if not reached, the proccess ends
     * @param executorSymbol the executor that has signaled success and is being judged
     */
    function initialize(bytes32 _minPledgeConditionId, bytes32 _finalConditionId, IERC20 _pledgeToken, bool singleExecutor,
        address executor,string memory executorName,string memory executorSymbol) external;
    
    
    /**
     * @notice signs an executor in the CommonGood process. Reverts if signing is not possible
     *
     * @param name the name of the executor, will be the name of its token
     * @param symbol the symbol of the executor, will be the symbol of its token
     */
    function executorJoin(string memory name, string memory symbol) external;
    
    /**
     * @notice judge an executor that has signaled success
     *
     * @param conditionDataId the condition data ID of the final condition
     * @param executioonTime execution time in the CommonGood process
     * @param judgeTime judge time in the CommonGood process - time duration for the judge after executor signals success.
     * @param judgeFee the fee that the judge receives for every judgement made
     * @param minPledge minimal pledge in the CommonGood process
     * @param dueTimePledge due time for the minimal pledge, after which, if not reached, the proccess ends
     * @param judgedExecutor the executor that has signaled success and is being judged
     * @param success the decision of the judge for the executor, true for success, false for failure
     */
    function judgeFinalCondition(bytes32 conditionDataId, uint executioonTime, uint judgeTime, uint judgeFee,
        uint minPledge, uint dueTimePledge,address judgedExecutor,bool success) external;
    

    /**
     * @notice pledge for the CommonGood process
     *
     * @param amount the amount of tokens to be pledged
     */
    function pledge(uint amount) external;

    
    /**
     * @notice withraw pledge for the process, in case the procees is finalized and success is not reached
     *
     * @param conditionDataId the condition data ID of the final condition
     * @param judge address of the judge 
     * @param executionTime execution time in the CommonGood process
     * @param judgeTime judge time in the CommonGood process - time duration for the judge after executor signals success.
     * @param judgeFee the fee that the judge receives for every judgement made
     * @param minPledge minimal pledge in the CommonGood process
     * @param dueTimePledge due time for the minimal pledge, after which, if not reached, the proccess ends
     */
    function withrawPledge(bytes32 conditionDataId, address judge, uint executionTime, uint judgeTime, 
        uint judgeFee, uint minPledge, uint dueTimePledge) external;
    

     /**
     * @notice redeem executor tokens for pledged tokens, in case of executor success
     *
     * @param executorTokensAmount amount of executor tokens to redeem
     */
    function redeem(uint executorTokensAmount) external;
    
    /**
     * @notice signal success as an executor 
     *
     * @param conditionDataId the condition data ID of the final condition
     * @param judge address of the judge 
     * @param executionTime execution time in the CommonGood process
     * @param judgeTime judge time in the CommonGood process - time duration for the judge after executor signals success.
     * @param judgeFee the fee that the judge receives for every judgement made
     * @param minPledge minimal pledge in the CommonGood process
     * @param dueTimePledge due time for the minimal pledge, after which, if not reached, the proccess ends
     */
    function signalSuccess(bytes32 conditionDataId, address judge, uint executionTime, uint judgeTime, 
        uint judgeFee,uint minPledge, uint dueTimePledge) external;
    
        
    /**
     * @notice withraw the executor fee
     *
     * @param conditionDataId the condition data ID of the final condition
     * @param judge address of the judge 
     * @param executionTime execution time in the CommonGood process
     * @param judgeTime judge time in the CommonGood process - time duration for the judge after executor signals success.
     * @param judgeFee the fee that the judge receives for every judgement made
     */
    function withrawExecutorFee(bytes32 conditionDataId, address judge, uint executionTime, 
        uint judgeTime, uint judgeFee) external;
    
        
    
}