pragma solidity ^0.8.2;

import '@openzeppelin/contracts/token/ERC20/ERC20.sol';
import '@openzeppelin/contracts/token/ERC20/IERC20.sol';

contract ExecutorToken is ERC20{
    constructor(
        uint256 supply, 
        address executor, 
        string memory executorName, 
        string memory executorSymbol) 
        ERC20(executorName, executorSymbol)
    {
        _mint(executor, supply);
    }
}

contract PledgeToken is ERC20{
    constructor(uint256 supply, address owner) ERC20("Pledge", "demo"){
        _mint(owner, supply);
    }
}

contract CGProcess{

    struct ExecutorData{
        uint256 executorData;
        ExecutorToken executorToken;
        bool isActive;
    }

    mapping (address => ExecutorData) public executors;
    address public judge;
    uint256 public minimalPledge;
    uint256 public totalPledge;
    mapping(address => uint256) public pledges;
    uint256 openingTime;
    uint256 minimalPledgeTime;
    uint256 closingTime;
    address winningExecutor;
    IERC20 public pledgeToken;

    //modifier onlyWhileActive {
    //    require(status == ProcessStatus.Active);
    //    _;
    //}

    event Pledge(address indexed from, uint256 amount);
    event Judgement(uint8 judgeDesicion);
    event TimeOut();
    event ExecutorResign();
    event WithrawPledge(address indexed supporter, uint256 amount);
    event Redeem(address indexed redeemer, uint256 executorTokensAmount);

    constructor(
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
        judge = _judge;
        minimalPledge = _minimalPledge;
        //executorToken = new ExecutorToken(1e24, executor);
        pledgeToken = IERC20(_pledgeTokenInstance);
        totalPledge = 0;
        openingTime = _openingTime;
        minimalPledgeTime = _minimalPledgeTime;
        closingTime = _closingTime;
        winningExecutor = address(0);
    }

    function isExecutor(address executorAddress) view internal returns(bool isIndeed) {
        return executors[executorAddress].isEntity;
    }

    function newExecutor(address executorAddress, uint executorData) internal returns(bool success) {
        if(isExecutor(executorAddress)) revert(); 
        executors[executorAddress].executorData = executorData;
        executors[executorAddress].isEntity = true;
        return true;
    }

    function deleteExecutor(address executorAddress) internal returns(bool success) {
      if(!isExecutor(executorAddress)) revert();
      executors[executorAddress].isEntity = false;
      return true;
    }

    function updateExecutor(address executorAddress, uint executorData) internal returns(bool success) {
      if(!isExecutor(executorAddress)) revert();
      executors[executorAddress].executorData = executorData;
      return true;
    }

    function pledge(uint256 amount) public onlyWhileActive{
        pledgeToken.transferFrom(msg.sender, address(this), amount);
        totalPledge += amount;
        pledges[msg.sender] += amount;
        emit Pledge(msg.sender, amount);
    }

    function updateStatus() public returns(uint8){
        
    }

    function judgeIt(ProcessStatus finalStatus, address winningExecutor) public onlyWhileActive{ 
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
        bool succcess = executorToken.transferFrom(msg.sender, address(this), executorTokensAmount);
        require(succcess, 'executor token transfer failed');
        uint256 gain = executorTokensAmount * totalPledge / 1e24;
        pledgeToken.transfer(msg.sender, gain);
        emit Redeem(msg.sender, executorTokensAmount);
    }

    function reportTimeOut() public{ 
        if ((block.timestamp >= closingTime  && ProcessStatus.Failure == ProcessStatus.Active) 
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