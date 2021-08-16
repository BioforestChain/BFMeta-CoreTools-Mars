import { GenesisBlock, BFChainCore } from "@bfchain/core";
export declare class MyGenesisBlock {
    private allAccount;
    private _txs;
    private getTxs;
    private setTxs;
    private genesisBlock;
    private netType;
    private accountAssetMap;
    private initAccountAsset;
    private setAccountAsset;
    private getAccountAsset;
    private getUsernameTransaction;
    private getDelegateTransaction;
    private getAcceptVoteTransaction;
    private getTransferAssetTransaction;
    private getLocationNameTransaction;
    private getSetLnsRecordValueTransaction;
    generateGenesisBlock(argv: BFChainCoreTools.GenerateBlockArgv, baseData: BFChainCore.GenesisAssetJSON, bfchainCore: BFChainCore): Promise<{
        genesisBlock: GenesisBlock;
        allAccount: {
            genesisAccount: BFChainCoreTools.AccountModel;
            delegates: BFChainCoreTools.AccountModel[];
        };
    }>;
    getGenesisBlock(): BFChainCore.GenesisBlockJSON;
    getAllAccount(): {
        genesisAccount: BFChainCoreTools.AccountModel;
        delegates: BFChainCoreTools.AccountModel[];
    };
    saveGenesisBlock(fileRootPath: string): void;
    saveAllAccounts(fileRootPath: string): void;
}
export declare const myGenesisBlock: MyGenesisBlock;
