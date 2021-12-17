import { BFChainCore } from "@bfchain/core";
import { BFChainSecret } from "@bfchain/coretools-secret";
export declare class GenerateGenesisBlock {
    private __netType;
    private __useLocalSecret;
    private __randomMagic;
    private __beginEpochTime;
    private __tpowOfWorkExemptionBlocks;
    private __secretLanguage;
    private __saveToFile;
    private __baseData;
    private __bfchainCore;
    private __bfchainSecret;
    private __genesisSecret;
    private __delegatesSecret;
    private __coreHelper;
    constructor(options?: BFChainCoreTools.GenerateBlockConfigOptins);
    private genesisSecret;
    private delegatesSecret;
    get bfchainCore(): BFChainCore;
    get bfchainSecret(): BFChainSecret;
    generateGenesisBlock(baseData?: BFChainCore.GenesisAssetJSON, blockPerRound?: number, forgeInterval?: number, beginEpochTime?: number, tpowOfWorkExemptionBlocks?: number, maxVotesPerBlock?: number, autoCalcMaxVotesPerBlock?: boolean): Promise<{
        genesisBlock: import("@bfchain/core").GenesisBlock;
        allAccount: {
            genesisAccount: BFChainCoreTools.AccountModel;
            delegates: BFChainCoreTools.AccountModel[];
        };
    }>;
}
