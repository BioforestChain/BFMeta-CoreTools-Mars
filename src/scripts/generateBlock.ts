import { CHAIN_TYPE } from "../helper";
import { GenerateGenesisBlock } from "../generateGenesisBlock";
import { BNID_TYPE } from "@bfchain/core";
import { LANGUAGE_TYPE } from "@bfchain/secret";

async function generateGenesisBlock(options: BFChainGenesisBlock.GenerateBlockConfigOptins) {
    const generator = new GenerateGenesisBlock(options);
    await generator.generateGenesisBlock();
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
