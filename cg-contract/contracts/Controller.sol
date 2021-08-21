// SPDX-License-Identifier: MIT
pragma solidity ^0.8.2;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "./interface/ICommonGoodFactory.sol";

contract Controller is Ownable, Pausable {
		ICommonGoodFactory public commonGoodFactory;

		 /**
     * @notice Used to initialize a new Controller contract
     *
     * @param _commonGoodFactory token used
     */
    constructor(address _commonGoodFactory) {
			commonGoodFactory = ICommonGoodFactory(_commonGoodFactory);
    }

		/**
     * @notice create a new user and assign them a wallet contract
     *
     * @param _completionBlockHeight UserId of the new wallet
     * @param _minAmountBlockHeight UserId of the new wallet
     * @param _maxAmount UserId of the new wallet
     * @param _minAmount UserId of the new wallet
     */
    function newCommonGood(uint256 _completionBlockHeight, uint256 _minAmountBlockHeight,
			uint256 _maxAmount, uint256 _minAmount)
			external
			onlyOwner returns (address) {
				address newWalletAddress = commonGoodFactory.createCommonGood(_completionBlockHeight, _minAmountBlockHeight, _maxAmount, _minAmount);
				require(newWalletAddress != address(0x0), "ERR_WALLET_FAILED");

				return newWalletAddress;
    }
}