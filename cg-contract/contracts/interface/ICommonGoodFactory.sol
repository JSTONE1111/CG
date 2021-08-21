// SPDX-License-Identifier: MIT
pragma solidity ^0.8.2;

interface ICommonGoodFactory {
    /**
     * @notice Triggered when a new CommonGood has been created
     *
     * @param _newCommonGoodAddress   Address of the Common Good contract
     */
    event CommonGoodCreated(address _newCommonGoodAddress);

    /**
     * @notice Create a new Common Good contract
     *
     * @param _completionBlockHeight UserId of the new wallet
     * @param _minAmountBlockHeight UserId of the new wallet
     * @param _maxAmount UserId of the new wallet
     * @param _minAmount UserId of the new wallet
     *
     */
    function createCommonGood(uint256 _completionBlockHeight,
			uint256 _minAmountBlockHeight, uint256 _maxAmount, uint256 _minAmount) external returns (address);
}
