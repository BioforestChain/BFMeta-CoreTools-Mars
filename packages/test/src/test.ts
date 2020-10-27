import { BNID_TYPE } from "@bfchain/core";
import { BFChainGenesisInfo, FORGE_INTERVAL, BaseHelper } from "@bfchain/coretools";

import type {} from "@bfchain/coretools";

(async () => {
  const configOptions: BFChainCoreTools.ConfigOptions = {
    bnidType: BNID_TYPE.TESTNET,
    chainName: "bfchain",
    chainAssetType: "bft",
    blockPerRound: 57,
    forgeInterval: FORGE_INTERVAL["10_SECONDS"],
  };

  const baseHelper = new BaseHelper();

  const bfchainGenesisBlock = new BFChainGenesisInfo(configOptions, {
    envType: "PRODUCTION",
    sourceRootPath: process.cwd() + "/genesisInfos",
  });

  const { genesisBlock, license } = bfchainGenesisBlock.getGenesisInfo();

  const bfchainCore = baseHelper.getBFChainCoreFactory("testnet", genesisBlock);

  const xx = await bfchainCore.block.recombineBlock(genesisBlock);

  await bfchainCore.block.getBlockFactoryFromHeight(xx.height).verify(xx);

  await bfchainCore.blockHelper.verifyBlockSignature(xx);

  console.log(genesisBlock);

  console.log(license);
})();
