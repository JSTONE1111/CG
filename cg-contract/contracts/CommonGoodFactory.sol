//// SPDX-License-Identifier: MIT
pragma solidity ^0.8.2;


import "@openzeppelin/contracts/proxy/Clones.sol";
import '@openzeppelin/contracts/token/ERC20/IERC20.sol';
import "./interface/ICommonGood.sol";


contract CommonGoodFactory {
    ICommonGood private commonGoodMaster;

    event CommonGoodCreated(address initialiser, address newCommonGood);

    /**
     * @notice Constructor for CommonGoodFactory contract
     *
     */
    constructor(address _commonGoodMaster) {
        commonGoodMaster = ICommonGood(_commonGoodMaster);
    }

    /**
     * @notice Create a new Common Good contract
     *
     */
    function createCommonGood(
        bytes32 minPledgeConditionId, 
        bytes32 finalConditionId,
        IERC20 _pledgeToken, 
        bool singleExecutor,
        address executor,
        string memory executorName,
        string memory executorSymbol
    )
        external
    {
        address proxy = Clones.clone(address(commonGoodMaster));
        ICommonGood(proxy).initialize(minPledgeConditionId, finalConditionId, _pledgeToken, singleExecutor, 
            executor, executorName, executorSymbol);

        emit CommonGoodCreated(msg.sender, proxy);
    }
}
   
