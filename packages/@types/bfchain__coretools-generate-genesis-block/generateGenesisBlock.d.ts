import { BFChainCore } from "@bfchain/core";
import { BFChainSecret } from "@bfchain/coretools-secret";
export declare class GenerateGenesisBlock {
    private __netType;
    private __useLocalSecret;
    private __randomMagic;
    private __beginEpochTime;
    private __secretLanguage;
    private __saveToFile;
    private __baseData;
    private __bfchainCore;
    private __bfchainSecret;
    private __genesisSecret;
    private __genesisGeneratorsSecrets;
    private __coreHelper;
    constructor(options?: BFChainCoreTools.GenerateBlockConfigOptins);
    private genesisSecret;
    private genesisGeneratorsSecrets;
    get bfchainCore(): BFChainCore;
    get bfchainSecret(): BFChainSecret;
    generateGenesisBlock(baseData?: BFChainCore.GenesisAssetJSON, blockPerRound?: number, forgeInterval?: number, beginEpochTime?: number): Promise<{
        genesisBlock: import("@bfchain/core").GenesisBlock;
        allAccount: {
            genesisAccount: BFChainCoreTools.AccountModel;
            genesisGenerators: BFChainCoreTools.AccountModel[];
        };
    }>;
}
