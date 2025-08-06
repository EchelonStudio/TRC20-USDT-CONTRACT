// const MyContract = artifacts.require('./MyContract.sol');

// module.exports = function (deployer) {
//   // deployer.deploy(MyContract);
// };

const USDT = artifacts.require("USDT");

module.exports = async function (deployer) {
  await deployer.deploy(USDT, "1000000000000000000000000");
  const instance = await USDT.deployed();
  console.log("✅ USDT Contract deployed at:", instance.address);
};
