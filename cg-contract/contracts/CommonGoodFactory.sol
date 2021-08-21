// SPDX-License-Identifier: MIT
pragma solidity ^0.8.2;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/proxy/transparent/ProxyAdmin.sol";
import "@openzeppelin/contracts/proxy/transparent/TransparentUpgradeableProxy.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "./interface/ICommonGood.sol";
import "./interface/ICommonGoodFactory.sol";
import "./interface/IVersionedContract.sol";

contract CommonGoodFactory is IVersionedContract, ICommonGoodFactory, Ownable {
    ICommonGood private commonGood;
    ProxyAdmin private proxyAdmin;

    /**
     * @notice Constructor for CommonGoodFactory contract
     *
     */
    constructor(address _commonGood) {
        commonGood = ICommonGood(_commonGood);
        proxyAdmin = new ProxyAdmin();
    }

    /**
     * @notice Create a new Common Good contract
     *
     * @param _completionBlockHeight UserId of the new wallet
     * @param _minAmountBlockHeight UserId of the new wallet
     * @param _maxAmount UserId of the new wallet
     * @param _minAmount UserId of the new wallet
     *
     */
    function createCommonGood(uint256 _completionBlockHeight, uint256 _minAmountBlockHeight,
        uint256 _maxAmount, uint256 _minAmount)
        external
        override
        returns (address)
    {
        require(address(commonGood) != address(0), "ERR_NO_COMMON_GOOD_CONTRACT");
        require(address(proxyAdmin) != address(0), "ERR_NO_PROXY_ADMIN");

        TransparentUpgradeableProxy commonGoodProxy = new TransparentUpgradeableProxy(
            address(commonGood),
            address(proxyAdmin),
            abi.encodeWithSignature(
                "initialize(uint256, uint256, uint256, uint256)",
                _minAmount,
                _maxAmount,
                _minAmountBlockHeight,
                _completionBlockHeight
            )
        );

        address commonGoodProxyAddress = address(commonGoodProxy);
        require(commonGoodProxyAddress != address(0), "ERR_NO_PROXY");

        emit CommonGoodCreated(commonGoodProxyAddress);
        return commonGoodProxyAddress;
    }

    /**
     * @notice Returns the storage, major, minor, and patch version of the contract.
     * @return The storage, major, minor, and patch version of the contract.
     */
    function getVersionNumber()
        external
        pure
        override
        returns (
            uint256,
            uint256,
            uint256,
            uint256
        )
    {
        return (1, 2, 0, 0);
    }
}
