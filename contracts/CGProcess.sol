pragma solidity ^0.8.2;

import '@openzeppelin/contracts/token/ERC20/ERC20.sol';
import '@openzeppelin/contracts/token/ERC20/IERC20.sol';

contract ExecutorToken is ERC20{
    constructor(uint256 supply, address executor) ERC20("Executor", "EXE"){
        _mint(executor, supply);
    }
}

contract PledgeToken is ERC20{
    constructor(uint256 supply, address owner) ERC20("Pledge", "demo"){
        _mint(owner, supply);
    }
}

contract CGProcess{
    enum ProcessStatus { Active, Failure, Success }

    ProcessStatus public status;
    address public executor;
    address public judge;
    uint256 public minimalPledge;
    uint256 public totalPledge;
    mapping(address => uint256) public pledges;
    uint256 openingTime;
    uint256 minimalPledgeTime;
    uint256 closingTime;
    ExecutorToken public executorToken;
    IERC20 public pledgeToken;

    modifier onlyWhileActive {
        require(status == ProcessStatus.Active);
        _;
    }

    event Pledge(address indexed from, uint256 amount);
    event Judgement(uint8 judgeDesicion);
    event TimeOut();
    event ExecutorResign();
    event WithrawPledge(address indexed supporter, uint256 amount);
    event Redeem(address indexed redeemer, uint256 executorTokensAmount);

    constructor(address _executor, 
        address _judge, 
        uint256 _minimalPledge, 
        address _pledgeTokenInstance,
        uint256 _openingTime,
        uint256 _minimalPledgeTime,
        uint256 _closingTime
        )
    {
        require(_openingTime >= block.timestamp);
        require(_minimalPledgeTime >= _openingTime);
        require(_closingTime >= _minimalPledgeTime);
        executor = _executor;
        judge = _judge;
        minimalPledge = _minimalPledge;
        executorToken = new ExecutorToken(1e24, executor);
        pledgeToken = PledgeToken(_pledgeTokenInstance);
        status = ProcessStatus.Active;
        totalPledge = 0;
        openingTime = _openingTime;
        minimalPledgeTime = _minimalPledgeTime;
        closingTime = _closingTime;
    }

    function pledge(uint256 amount) public onlyWhileActive{
        pledgeToken.transferFrom(msg.sender, address(this), amount);
        totalPledge += amount;
        pledges[msg.sender] += amount;
        emit Pledge(msg.sender, amount);
    }

    function judgeIt(ProcessStatus finalStatus) public onlyWhileActive{ 
        require(msg.sender == judge, "only the judge can judge");
        require(finalStatus == ProcessStatus.Success || finalStatus == ProcessStatus.Failure, 'must judge Success or Failure');
        status = finalStatus;
        emit Judgement(uint8(finalStatus));
    }

    function withrawPledge() public{
        require(status == ProcessStatus.Failure, 'Can only withraw if Failure');
        require(pledges[msg.sender] > 0, "don't have pledge");
        uint256 pledgeAmount = pledges[msg.sender];
        pledges[msg.sender] = 0; 
        pledgeToken.transfer(msg.sender, pledgeAmount);
        emit WithrawPledge(msg.sender, pledgeAmount);
    }

    function redeem(uint256 executorTokensAmount) public{
        require(status == ProcessStatus.Success, 'can only redeem when Successs');
        require(executorTokensAmount > 0);
        executorToken.transferFrom(msg.sender, address(this), executorTokensAmount);
        uint256 gain = executorTokensAmount * totalPledge / 1e24;
        pledgeToken.transfer(msg.sender, gain);
        emit Redeem(msg.sender, executorTokensAmount);
    }

    function reportTimeOut() public{ 
        if ((block.timestamp >= closingTime  && status == ProcessStatus.Active) 
            || (block.timestamp >= minimalPledgeTime && totalPledge < minimalPledge)){
            status = ProcessStatus.Failure;
            emit TimeOut();
        }
    }

    function executorResign() public onlyWhileActive{ 
        require(msg.sender == executor, "Only the executor");
        status = ProcessStatus.Failure;
        emit ExecutorResign();
    }

}