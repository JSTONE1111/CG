//// SPDX-License-Identifier: MIT
pragma solidity ^0.8.2;


import "@openzeppelin/contracts/proxy/Clones.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "./CommonGoodSingleExec.sol";


/// @notice Factory for Common Good processes with single executor
contract CommonGoodFactorySingleExec {
    CommonGoodSingleExec private master;

    event CommonGoodCreated(address initialiser, address newCommonGood, bytes32 conditionDataId);

    /**
     * @notice Constructor for CommonGoodFactory contract
     * @param _master Master implementation for the Common Good
     */
    constructor(address _master) {
        master = CommonGoodSingleExec(_master);
    }

    /**
    * @param _executor The executor in the process
    * @param _judge The judge in the process
    * @param _conditionDataId Identifier of the condition for process success, e.g. an IPFS content identifier
    * @param _processDueTime Final time of the process. If this time is reached with no suceess of the executor, 
       the process is considered as failed and pledgers can withraw their pledge
    * @param _minPledge Minimal pledge required to reach within a predefined time. If not reached the process is considered 
       as failed and pledgers can withraw their pledge
    * @param _minPledgeDueTime predefined time for the minimal pledge to be reached
    * @param _pledgeToken The pledge token in the process
    * @param _executorName The name which will be used in for the executor token
    * @param _executorSymbol The symbol which will be used in for the executor token
    */
    function createCommonGood(
        address _executor,
        address _judge,
        bytes32 _conditionDataId,
        uint _processDueTime,
        uint _minPledge,
        uint _minPledgeDueTime,
        IERC20 _pledgeToken, 
        string memory _executorName,
        string memory _executorSymbol
    )
        external
    {
        address proxy = Clones.clone(address(master));
        CommonGoodSingleExec(proxy).initialize(_executor, _judge, _processDueTime, _minPledge, _minPledgeDueTime,
            _pledgeToken, _executorName, _executorSymbol);

        emit CommonGoodCreated(msg.sender, proxy, _conditionDataId);
    }
}
   
