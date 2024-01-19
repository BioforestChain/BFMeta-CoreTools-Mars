import { GenerateGenesisBlock } from "../generateGenesisBlock";
import { BNID_TYPE } from "@bfchain/core";
import { SECRET_LANGUAGE_TYPE } from "@bfchain/coretools-secret";

async function generateGenesisBlock(
  options: BFChainCoreTools.GenerateBlockConfigOptins,
  blockPerRound = 57,
  forgeInterval = 64,
  beginEpochTime = new Date(new Date("2023-01-01").setHours(0, 0, 0, 0)).getTime(),
) {
  const generator = new GenerateGenesisBlock(options);
  await generator.generateGenesisBlock(undefined, blockPerRound, forgeInterval, beginEpochTime);
}

(async () => {
  try {
    const testOptions: BFChainCoreTools.GenerateBlockConfigOptins = {
      bnidType: BNID_TYPE.TESTNET,
      useLocalSecret: true,
      randomMagic: true,
      secretLanguage: SECRET_LANGUAGE_TYPE.ENGLISH,
      saveToFile: true,
    };

    await generateGenesisBlock(
      testOptions,
      10,
      10,
      new Date(new Date().setHours(0, 0, 0, 0)).getTime(),
    );

    await generateGenesisBlock(
      testOptions,
      57,
      10,
      new Date(new Date().setHours(0, 0, 0, 0)).getTime(),
    );

    await generateGenesisBlock(
      testOptions,
      10,
      64,
      new Date(new Date().setHours(0, 0, 0, 0)).getTime(),
    );

    await generateGenesisBlock(
      testOptions,
      57,
      64,
      new Date(new Date().setHours(0, 0, 0, 0)).getTime(),
    );

    const mainOptions: BFChainCoreTools.GenerateBlockConfigOptins = {
      bnidType: BNID_TYPE.MAINNET,
      useLocalSecret: true,
      randomMagic: false,
      secretLanguage: SECRET_LANGUAGE_TYPE.ENGLISH,
    };

    await generateGenesisBlock(mainOptions, undefined, undefined, undefined);
  } catch (e) {
    console.log(e);
  }
})();
