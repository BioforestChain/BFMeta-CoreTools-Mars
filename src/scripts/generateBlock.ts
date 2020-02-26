import { CHAIN_TYPE } from "../helper";
import { GenerateGenesisBlock } from "../generateGenesisBlock";
import { BNID_TYPE } from "@bfchain/core";
import { LANGUAGE_TYPE } from "@bfchain/secret";

(async () => {
    const generateBlockOptions: BFChainGenesisBlock.GenerateBlockConfigOptins = {
        bnidType: BNID_TYPE.MAINNET,
        chainType: CHAIN_TYPE.MAIN_CHAIN,
        useLocalSecret: true,
        randomMagic: false,
        secretLanguage: LANGUAGE_TYPE.ENGLISH,
    };
    const generator = new GenerateGenesisBlock(generateBlockOptions);
    await generator.generateGenesisBlock();
})();
