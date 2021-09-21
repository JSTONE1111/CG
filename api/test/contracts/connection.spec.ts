import { Contract } from "web3-eth-contract";
import { CommonGoodContract } from '../../src/service/contracts';
import { CreateCommonGoodInput } from '../../src/service/contracts/types';
import * as web3 from '../../src/service/contracts/web3';


jest.setTimeout(30000)
describe("Common Good Contract", () => {

	describe("Create Common Good", () => {
									it("success", async () => {
																const currentTime = await web3.getBlockCurrentTime();
																const [owner, judge] = await web3.web3.eth.getAccounts();
																const conditionDataId = "0x20160528";
																const processDueTime = Number(currentTime) + 1000
																const minPledgeDueTime = Number(currentTime) + 500
																const minPledge = 50000000
																const pledgeTokenAmount = 90000000000000
																const gasLimit = web3.getLatestBlockGasLimit();

																const data: CreateCommonGoodInput = {
																								conditionDataId,
																								processDueTime,
																								minPledgeDueTime,
																								minPledge,
																								judge,
																								pledgeTokenAmount

																}
																const resposne = await CommonGoodContract.createCommonGood(data);

									}),
									it("fail", (done) => {

									})
	})

	describe("Pledge", () => {
									it("success", (done) => {

									}),
									it("fail", (done) => {

									})
	})

	describe("Judge Success	", () => {
									it("success", (done) => {

									}),
									it("fail", (done) => {

									})
	})

	describe("Withdraw Pledge", () => {
									it("success", (done) => {

									}),
									it("fail", (done) => {

									})
	})

	describe("Is Process Timedout", () => {
									it("success", (done) => {

									}),
									it("fail", (done) => {

									})
	})

	describe("Is Minimum Pledge Timedout", () => {
									it("success", (done) => {

									}),
									it("fail", (done) => {

									})
	})

})

//
// export const getFactoryContract = async (): Promise<any> => {
// 								try {
// 																const web3 = getWeb3();
// 																const FactoryContractCG: Contract = new web3.eth.Contract(
// 																								CGSingleExecFactory as web3Utils.AbiItem[],
// 																								"0xBDB171155b6CD6b215A9553f61368895Bca9e94D" // CG Factory deployed contract
// 																);
// 																const currentTime = await getCurrentTimeInBlock
// 																const [owner, judge] = await web3.eth.getAccounts();
//
// 																const pledgeToken: Contract = await deploy_pledge_token(owner);
// 																const pledgeTokenAddress = pledgeToken?.options?.address
// 																const conditionDataId = "0x20160528";
// 																const processDueTime = Number(currentTime) + 1000
// 																const minPledgeDueTime = Number(currentTime) + 500
// 																const minPledge = 50000000
// 																const gasLimit = (await web3.eth.getBlock("latest")).gasLimit
//
// 																const factory_res = await FactoryContractCG.methods.createCommonGood(
// 																								judge, //address
// 																								web3.utils.asciiToHex(conditionDataId), //bytes32
// 																								web3.utils.toBN(processDueTime), //uint256
// 																								web3.utils.toBN(minPledge),//uint256
// 																								web3.utils.toBN(minPledgeDueTime),//uint256
// 																								pledgeTokenAddress, //address
// 																).send({ from: owner, gas: gasLimit })
//
// 																return factory_res;
// 																console.log('factory_res', factory_res.events.CommonGoodCreated);
// 								} catch (err) {
// 																console.log('err', err)
// 								}
//
// }
//
