import { BNID_TYPE } from "@bfchain/core";
import { ChainLicense } from "@bfchain/license";
import { BFChainGenesisInfo, FORGE_INTERVAL, CoreHelper } from "@bfchain/coretools";

import type {} from "@bfchain/coretools";

(async () => {
  const configOptions: BFChainCoreTools.ConfigOptions = {
    bnidType: BNID_TYPE.MAINNET,
    chainName: "bfchain",
    chainAssetType: "bft",
    blockPerRound: 57,
    forgeInterval: FORGE_INTERVAL["128_SECONDS"],
  };

  const coreHelper = new CoreHelper();

  const bfchainGenesisBlock = new BFChainGenesisInfo(configOptions);

  const { genesisBlock, license } = await bfchainGenesisBlock.getGenesisInfo();

  const bfchainCore = coreHelper.getBFChainCoreFactory("testnet", genesisBlock);

  const height = await bfchainCore.patchInstaller.getPatchEffectiveAfterHeightByVersion(
    genesisBlock.version,
  );

  await bfchainCore.patchInstaller.changeHeight(height);

  const xx = await bfchainCore.block.recombineBlock<BFChainCore.GenesisBlock>(genesisBlock);

  console.log(xx.asset.genesisAsset.maxMultipleOfEntityAndMainAsset);

  await bfchainCore.block.getBlockFactoryFromHeight(xx.height).verify(xx);

  await bfchainCore.blockHelper.verifyBlockSignature(xx);

  console.log(genesisBlock);

  const chainLicense = new ChainLicense(license, bfchainCore.keypairHelper);

  console.log(license);

  console.log(chainLicense.verified);
})();
