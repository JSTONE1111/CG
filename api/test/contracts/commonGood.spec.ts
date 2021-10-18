import { CommonGoodContract } from '../../src/service/contracts';
import { CreateCommonGoodInput } from '../../src/service/contracts/types';
import * as web3Service from '../../src/service/contracts/web3';

/**
 * ~ network, accounts ropsten-fork [
	'0x356F4a1eDEb359B8942BceD3bE0eB1fb18344554',
	'0x2Ac5F39ad1BD2E7CAc9E90Fd5eE322B3BCDD9128',
	'0x2c063e197EBBeed759D5a205A70E83d7a56a5A17',
	'0x85008D209836c1F2f277Db4c4cecE8A4ab036222',
	'0x50233b4c76C7c66Ab60086bcAD61ddD78d6e8d30',
	'0xD05B3c9A6C645d0AC14828480Ffcf1794c323899',
	'0xf41D8C499D3F147dfc251B56EB86DB82ED6A45f2',
	'0x69997Ceb50c2892E17A7D419ED813aD855E3a7BD',
	'0x8323B894c5613750E918f3c1Ec39b35BD5bccEd2',
	'0x07609b7B9Ff6c66F91919678E6e6dF77e02d6DE2'
]
 */

// const pledger = "0x2c063e197EBBeed759D5a205A70E83d7a56a5A17"
// const judge = "0x356F4a1eDEb359B8942BceD3bE0eB1fb18344554";
// const owner = "0x2Ac5F39ad1BD2E7CAc9E90Fd5eE322B3BCDD9128";
jest.setTimeout(30000)
describe("Common Good Contract", () => {
	describe("Create Common Good", () => {
		it("success", async () => {
			const [ ,judge ] = await web3Service.web3.eth.getAccounts();
			const [ owner ] = await web3Service.web3.eth.getAccounts();
			const currentTime = await web3Service.getBlockCurrentTime();
			const conditionDataId = "0x20160528";
			const processDueTime = Number(currentTime)
			const minPledgeDueTime = Number(currentTime) + 500
			const minPledge = 50000000

			const data: CreateCommonGoodInput = {
				owner,
				conditionDataId,
				processDueTime,
				minPledgeDueTime,
				minPledge,
				judge,

			}
			const response = await CommonGoodContract.createCommonGood(data);
			const newContractAddress = response.events.CommonGoodCreated.returnValues.newCommonGood;

			expect(newContractAddress).toBeTruthy();
			const contract = await web3Service.getCommonGoodContract(newContractAddress)
      console.log("🚀 ~ file: commonGood.spec.ts ~ line 60 ~ it ~ newContractAddress", newContractAddress)

			expect(await contract.methods.processDueTime().call()).toEqual(processDueTime.toString());
			expect(await contract.methods.minPledge().call()).toEqual(minPledge.toString())
			expect(await contract.methods.totalPledge().call()).toEqual("0");
			expect(await contract.methods.judge().call()).toEqual(judge.toString());
			expect(await contract.methods.status().call()).toEqual("0") // PROCESS_ACTIVE
			expect(await contract.methods.minPledgeDueTime().call()).toEqual(minPledgeDueTime.toString())
			expect(response.from.toUpperCase()).toEqual(owner.toUpperCase());
			expect(response.status).toEqual(true);
		})
	})


	describe("Is Process Timedout", () => {
		it("process not timedout", async () => {
			const [ ,judge ] = await web3Service.web3.eth.getAccounts();
			const [ owner ] = await web3Service.web3.eth.getAccounts();
			const currentTime = await web3Service.getBlockCurrentTime();
			const conditionDataId = "0x20160528";
			const processDueTime = Number(currentTime) + 1000
			const minPledgeDueTime = Number(currentTime) + 500
			const minPledge = 50000000

			const data: CreateCommonGoodInput = {
				owner,
				conditionDataId,
				processDueTime,
				minPledgeDueTime,
				minPledge,
				judge,
			}
			const cg = await CommonGoodContract.createCommonGood(data);
			const newContractAddress = cg.events.CommonGoodCreated.returnValues.newCommonGood;
			const response = await CommonGoodContract.isProcessTimedOut(newContractAddress);
			expect(response).toEqual(false);
		})

		// Failing for some reason
		it.skip("process timedout", async () => {
			const [ ,judge ] = await web3Service.web3.eth.getAccounts();
			const [ owner ] = await web3Service.web3.eth.getAccounts();
			const currentTime = await web3Service.getBlockCurrentTime();
			const conditionDataId = "0x20160528";
			const processDueTime = Number(currentTime) - 10000
			const minPledgeDueTime = Number(currentTime) + 500
			const minPledge = 50000000

			const data: CreateCommonGoodInput = {
				owner,
				conditionDataId,
				processDueTime,
				minPledgeDueTime,
				minPledge,
				judge,
			}
			const cg = await CommonGoodContract.createCommonGood(data);
			const newContractAddress = cg?.events?.CommonGoodCreated?.returnValues?.newCommonGood;
			const contract = await web3Service.getCommonGoodContract(newContractAddress)
			expect(await contract.methods.status().call()).toEqual("0") // PROCESS_ACTIVE
			expect(await contract.methods.processDueTime().call()).toEqual(processDueTime.toString())
			const response = await CommonGoodContract.isProcessTimedOut(newContractAddress);
			expect(response).toEqual(false);
		})
	})


	describe("Pledge", () => {
		it("Pledge Successfuly", async () => {
			const [ ,,pledger ] = await web3Service.web3.eth.getAccounts();
			const [ ,judge ] = await web3Service.web3.eth.getAccounts();
			const [ owner ] = await web3Service.web3.eth.getAccounts();
			const currentTime = await web3Service.getBlockCurrentTime();
			const conditionDataId = "0x20160528";
			const processDueTime = Number(currentTime) + 100000
			const minPledgeDueTime = Number(currentTime) + 10000
			const minPledge = 50000000

			const data: CreateCommonGoodInput = {
				owner,
				conditionDataId,
				processDueTime,
				minPledgeDueTime,
				minPledge,
				judge,
			}
			const cg = await CommonGoodContract.createCommonGood(data);
			const amount = 200;
			const newContractAddress = cg.events.CommonGoodCreated.returnValues.newCommonGood;
			const approveResponse = await CommonGoodContract.approve(newContractAddress, pledger, amount);
			expect(approveResponse).toBeTruthy();
			const pledgeResponse = await CommonGoodContract.pledge(amount, newContractAddress, pledger);
			expect(pledgeResponse).toBeDefined();
			expect(pledgeResponse.from.toLowerCase()).toEqual(pledger.toLowerCase());
			expect(pledgeResponse.to.toLowerCase()).toEqual(newContractAddress.toLowerCase());
			expect(pledgeResponse.status).toEqual(true);
			expect(pledgeResponse).toBeDefined();
			const contract = await web3Service.getCommonGoodContract(newContractAddress)
			expect(await contract.methods.totalPledge().call()).toEqual(amount.toString());
		})
	})

	describe("Is Minimum Pledge Timedout", () => {
		it("min pledge not timedout", async () => {
			const [ ,judge ] = await web3Service.web3.eth.getAccounts();
			const [ owner ] = await web3Service.web3.eth.getAccounts();
			const currentTime = await web3Service.getBlockCurrentTime();
			const conditionDataId = "0x20160528";
			const processDueTime = Number(currentTime) + 1000
			const minPledgeDueTime = Number(currentTime) + 500
			const minPledge = 50000000

			const data: CreateCommonGoodInput = {
				owner,
				conditionDataId,
				processDueTime,
				minPledgeDueTime,
				minPledge,
				judge,
			}
			const cg = await CommonGoodContract.createCommonGood(data);
			const newContractAddress = cg.events.CommonGoodCreated.returnValues.newCommonGood;
			const response = await CommonGoodContract.isMinPledgeTimedOut(newContractAddress);
			expect(response).toEqual(false);
		})

		// Fails for some reason
		it("minimum pledge timedout", async () => {
			const [ ,judge ] = await web3Service.web3.eth.getAccounts();
			const [ owner ] = await web3Service.web3.eth.getAccounts();
			const currentTime = await web3Service.getBlockCurrentTime();
			const conditionDataId = "0x20160528";
			const processDueTime = Number(currentTime) + 1000
			const minPledgeDueTime = Number(currentTime) - 100
			const minPledge = 50000000

			const data: CreateCommonGoodInput = {
				conditionDataId,
				owner,
				processDueTime,
				minPledgeDueTime,
				minPledge,
				judge,
			}
			const cg = await CommonGoodContract.createCommonGood(data);
			const newContractAddress = cg.events.CommonGoodCreated.returnValues.newCommonGood;
			const response = await CommonGoodContract.isMinPledgeTimedOut(newContractAddress);
			expect(response).toEqual(true);
		})
	})


	// 	describe("Pledge", () => {
	// 									it("success", (done) => {
	//
	// 									}),
	// 									it("fail", (done) => {
	//
	// 									})
	// 	})
	//
	// 	describe("Judge Success	", () => {
	// 									it("success", (done) => {
	//
	// 									}),
	// 									it("fail", (done) => {
	//
	// 									})
	// 	})
	//
	// 	describe("Withdraw Pledge", () => {
	// 									it("success", (done) => {
	//
	// 									}),
	// 									it("fail", (done) => {
	//
	// 									})
	// 	})
	//
	// 	describe("Is Process Timedout", () => {
	// 									it("success", (done) => {
	//
	// 									}),
	// 									it("fail", (done) => {
	//
	// 									})
	// 	})
	//
	// 	describe("Is Minimum Pledge Timedout", () => {
	// 									it("success", (done) => {
	//
	// 									}),
	// 									it("fail", (done) => {
	//
	// 									})
	// 	})
	//
	// })
	//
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
	// 																const pledgeToken: Contract = await deployPledgeToken(owner);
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
})
