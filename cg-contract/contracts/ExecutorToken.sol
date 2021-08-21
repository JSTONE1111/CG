// SPDX-License-Identifier: MIT
pragma solidity ^0.8.2;

import '@openzeppelin/contracts/token/ERC20/ERC20.sol';
import '@openzeppelin/contracts/token/ERC20/IERC20.sol';

contract ExecutorToken is ERC20 {
    constructor(
        uint256 supply,
        address executor,
        string memory name,
        string memory symbol
    )
        ERC20(name, symbol)
    {
        _mint(executor, supply);
    }
}