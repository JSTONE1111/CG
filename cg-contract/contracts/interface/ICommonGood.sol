// SPDX-License-Identifier: MIT
pragma solidity ^0.8.2;

/**
 * @title CommonGood contract interface
 * @dev A CommonGood contract
 * @author Esraa
 */
interface ICommonGood {
    /**
     * @notice Used to initialize a new CommonGood contract
     *
     * @param _minAmount minimum amount for work start
     * @param _maxAmount minimum amount for work start
     * @param _maxAmountBlockHeight block number to check if minimumAmount met
     * @param _completionBlockHeight contract expiring block height
     *
     */
    function initialize(
				uint256 _minAmount,
				uint256 _maxAmount,
				uint256 _maxAmountBlockHeight,
				uint256 _completionBlockHeight
    ) external;
}