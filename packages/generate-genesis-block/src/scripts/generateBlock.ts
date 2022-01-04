import { GenerateGenesisBlock } from "../generateGenesisBlock";
import { BNID_TYPE } from "@bfchain/core";
import { SECRET_LANGUAGE_TYPE } from "@bfchain/coretools-secret";

async function generateGenesisBlock(
  options: BFChainCoreTools.GenerateBlockConfigOptins,
  blockPerRound = 57,
  forgeInterval = 128,
  beginEpochTime = new Date(new Date("2020-01-01").setHours(0, 0, 0, 0)).getTime(),
  tpowOfWorkExemptionBlocks?: number,
  maxVotesPerBlock?: number,
  autoCalcMaxVotesPerBlock = true,
) {
  const generator = new GenerateGenesisBlock(options);
  await generator.generateGenesisBlock(
    undefined,
    blockPerRound,
    forgeInterval,
    beginEpochTime,
    tpowOfWorkExemptionBlocks,
    maxVotesPerBlock,
    autoCalcMaxVotesPerBlock,
  );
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
      128,
      new Date(new Date().setHours(0, 0, 0, 0)).getTime(),
      1,
    );

    await generateGenesisBlock(
      testOptions,
      57,
      128,
      new Date(new Date().setHours(0, 0, 0, 0)).getTime(),
      1000,
    );

    const mainOptions: BFChainCoreTools.GenerateBlockConfigOptins = {
      bnidType: BNID_TYPE.MAINNET,
      useLocalSecret: true,
      randomMagic: false,
      secretLanguage: SECRET_LANGUAGE_TYPE.ENGLISH,
    };

    await generateGenesisBlock(mainOptions, undefined, undefined, undefined, 1000);
  } catch (e) {
    console.log(e);
  }
})();
