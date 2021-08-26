/* eslint-disable no-console */
const Migrations = artifacts.require('Migrations');
const CommonGoodSingleExec = artifacts.require('CommonGoodSingleExec');
const CommonGoodMultipleExec = artifacts.require('CommonGoodMultipleExec');
const CommonGoodFactorySingleExec = artifacts.require('CommonGoodFactorySingleExec');
const CommonGoodFactoryMultipleExec = artifacts.require('CommonGoodFactoryMultipleExec');

module.exports = (deployer, network, accounts) => {
  deployer.deploy(Migrations).then(async (migrations) => {
    console.log(`Migrations address ${migrations.address}`);
    console.log('🚀 ~ network, accounts', network, accounts);

    // Deploy logic/implementation contracts
    const commonGoodSingleExec = await deployer.deploy(CommonGoodSingleExec);
    console.log('🚀 ~ Common Good Single Exec Contract Address', commonGoodSingleExec.address);
    const commonGoodMultipleExec = await deployer.deploy(CommonGoodMultipleExec);
    console.log('🚀 ~ Common Good Multiple Exec Contract Address', commonGoodMultipleExec.address);

    // Deploy factory
    const commonGoodFactorySingleExec = await deployer.deploy(CommonGoodFactorySingleExec, commonGoodSingleExec.address);
    console.log('🚀 ~ Common Good Single Exec Factory Contract Address', commonGoodFactorySingleExec.address);
    const commonGoodFactoryMultipleExec = await deployer.deploy(CommonGoodFactoryMultipleExec, commonGoodMultipleExec.address);
    console.log('🚀 ~ Common Good Multiple Exec Factory Contract Address', commonGoodFactoryMultipleExec.address);

  })
}
