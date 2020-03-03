import { BNID_TYPE } from "@bfchain/core";
import { BFChainGenesisBlock, FORGE_INTERVAL } from "@bfchain/coretools";

import type {} from "@bfchain/coretools";

(async () => {
  const configOptions: BFChainCoreTools.ConfigOptions = {
    bnidType: BNID_TYPE.TESTNET,
    chainName: "bfchain",
    chainAssetType: "bft",
    blockPerRound: 57,
    forgeInterval: FORGE_INTERVAL["10_SECONDS"],
  };

  const bfchainGenesisBlock = new BFChainGenesisBlock(configOptions);

  const { genesisBlock, license } = bfchainGenesisBlock.getGenesisInfo();

  console.log(genesisBlock);

  console.log(license);
})();
