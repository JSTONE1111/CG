// SPDX-License-Identifier: MIT
pragma solidity ^0.8.2;

import "@openzeppelin/contracts/utils/math/SafeMath.sol";
import "@openzeppelin/contracts/proxy/utils/Initializable.sol";
import "./interface/ICommonGood.sol";
import "./interface/IVersionedContract.sol";

contract CommonGood is ICommonGood, IVersionedContract, Initializable {
    struct Executor{
        ExecutorToken executorToken;
        uint signalTime;
    }

    uint256 public minAmount;
    uint256 public maxAmount;
    uint256 public minAmountBlockHeight;
    uint256 public maxBlockHeight;

     /**
     * @notice used to initialize a new CommonGood contract
     *
     * @param _minAmount minimum amount for work start
     * @param _maxAmount minimum amount for work start
     * @param _minAmountBlockHeight block number to check if minimumAmount met
     * @param _completionBlockHeight contract expiring block height
     */
    function initialize(
        uint256 _minAmount,
        uint256 _maxAmount,
        uint256 _minAmountBlockHeight,
        uint256 _completionBlockHeight
    ) external override initializer {
        minAmount = _minAmount;
        maxAmount = _maxAmount;
        minAmountBlockHeight = _minAmountBlockHeight;
        maxBlockHeight = _completionBlockHeight;
    }

    /**
     * @notice Returns the storage, major, minor, and patch version of the contract.
     * @return The storage, major, minor, and patch version of the contract.
     */
    function getVersionNumber() external pure override
        returns (
            uint256,
            uint256,
            uint256,
            uint256
        ) {
        return (1, 2, 0, 0);
    }
}