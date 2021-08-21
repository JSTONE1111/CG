/* eslint-disable no-console */
const Migrations = artifacts.require('Migrations')
const Controller = artifacts.require('Controller')
const CommonGood = artifacts.require('CommonGood')
const CommonGoodFactory = artifacts.require('CommonGoodFactory')

module.exports = (deployer, network, accounts) => {
  deployer.deploy(Migrations).then(async (migrations) => {
    console.log(`Migrations address ${migrations.address}`)
    console.log('🚀 ~ network, accounts', network, accounts)
    // Deploy logic/implementation contracts
    const commonGood = await deployer.deploy(CommonGood)
    console.log('🚀 ~ Common Good Contract Address', commonGood.address)

    // Deploy factory
    const commonGoodFactory = await deployer.deploy(CommonGoodFactory, commonGood.address)
    console.log('🚀 ~ Common Good Factory Contract Address', commonGoodFactory.address)

    // Deploy controller
    const controller = await deployer.deploy(Controller, commonGoodFactory.address)
    console.log('🚀 ~ Controller Contract Address', controller.address)
  })
}
