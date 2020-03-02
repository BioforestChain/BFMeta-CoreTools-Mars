import { CHAIN_TYPE } from "../helper";
import { GenerateGenesisBlock } from "../generateGenesisBlock";
import { BNID_TYPE } from "@bfchain/core";
import { LANGUAGE_TYPE } from "@bfchain/secret";

async function generateGenesisBlock(options: BFChainGenesisBlock.GenerateBlockConfigOptins, blockPerRound = 57, forgeInterval = 128) {
    const generator = new GenerateGenesisBlock(options);
    await generator.generateGenesisBlock(undefined, undefined, blockPerRound, forgeInterval);
}

(async () => {
    try {
        const testOptions: BFChainGenesisBlock.GenerateBlockConfigOptins = {
            bnidType: BNID_TYPE.TESTNET,
            chainType: CHAIN_TYPE.MAIN_CHAIN,
            useLocalSecret: true,
            randomMagic: false,
            secretLanguage: LANGUAGE_TYPE.ENGLISH,
        };

        await generateGenesisBlock(testOptions);

        await generateGenesisBlock(testOptions, 10, 10);

        await generateGenesisBlock(testOptions, 57, 10);

        const mainOptions: BFChainGenesisBlock.GenerateBlockConfigOptins = {
            bnidType: BNID_TYPE.MAINNET,
            chainType: CHAIN_TYPE.MAIN_CHAIN,
            useLocalSecret: true,
            randomMagic: false,
            secretLanguage: LANGUAGE_TYPE.ENGLISH,
        };

        await generateGenesisBlock(mainOptions);
    } catch (e) {
        console.log(e);
    }
})();
