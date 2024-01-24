import { GenesisBlock, BFChainCore } from "@bfchain/core";
export declare class MyGenesisBlock {
    private allAccount;
    private _txs;
    private getTxs;
    private setTxs;
    private genesisBlock;
    private netType;
    private __accountsAssets;
    private __setAccountAsset;
    private __getTransferAssetTransaction;
    private __getLocationNameTransaction;
    private __getIssueEntityFactoryTransaction;
    private __getIssueEntityTransaction;
    generateGenesisBlock(argv: BFChainCoreTools.GenerateBlockArgv, baseData: BFChainCore.GenesisAssetJSON, bfchainCore: BFChainCore): Promise<{
        genesisBlock: GenesisBlock;
        allAccount: {
            genesisAccount: BFChainCoreTools.AccountModel;
            genesisGenerators: BFChainCoreTools.AccountModel[];
        };
    }>;
    getGenesisBlock(): BFChainCore.GenesisBlockJSON;
    getAllAccount(): {
        genesisAccount: BFChainCoreTools.AccountModel;
        genesisGenerators: BFChainCoreTools.AccountModel[];
    };
    saveGenesisBlock(fileRootPath: string): void;
    saveAllAccounts(fileRootPath: string): void;
}
export declare const myGenesisBlock: MyGenesisBlock;
