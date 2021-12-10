/* eslint-disable no-console */
const Migrations = artifacts.require('Migrations')
const CommonGood = artifacts.require('CommonGood')
const CommonGoodFactory = artifacts.require('CommonGoodFactory')
const PledgeToken = artifacts.require('PledgeToken')

module.exports = (deployer, network, accounts) => {
  let [ owner, _judge, pledger ] = accounts;
  deployer.deploy(Migrations).then(async (migrations) => {
    console.log(`Migrations address ${migrations.address}`)
    console.log('🚀 ~ network, accounts', network, accounts)
    // Deploy pledge token
    const pledgeToken = await deployer.deploy(PledgeToken, web3.utils.toBN("1000000000000000000000"), owner)

    // Transfer some tokens to pledger
    await pledgeToken.transfer(pledger, web3.utils.toBN("100000000000000000000"));

    // Deploy logic/implementation contracts
    const commonGood = await deployer.deploy(CommonGood)
    console.log('🚀 ~ Common Good Contract Address', commonGood.address)

    // Deploy factory
    const commonGoodFactory = await deployer.deploy(CommonGoodFactory, commonGood.address)
    console.log('🚀 ~ Copy the following to BACKEND env')
    console.log(`COMMON_GOOD_FACTORY_ADDRESS="${commonGoodFactory.address}"`);
    console.log(`COMMON_GOOD_PLEDGE_TOKEN_ADDRESS="${pledgeToken.address}"`);
    console.log('🚀 ~ Copy the following to CLIENT env')
    console.log(`REACT_APP_COMMON_GOOD_FACTORY_ADDRESS="${commonGoodFactory.address}"`);
    console.log(`REACT_APP_COMMON_GOOD_PLEDGE_TOKEN_ADDRESS="${pledgeToken.address}"`);
  })
}
