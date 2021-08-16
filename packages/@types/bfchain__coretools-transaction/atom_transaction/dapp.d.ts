import { TransactionBase } from "./_txbase";
import { DAppTransaction, BFChainCore } from "@bfchain/core";
declare class MyDApp extends TransactionBase<DAppTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.DAppAssetJSON, bfchainCore: BFChainCore): Promise<DAppTransaction>;
    generateDApp(argv: BFChainCoreTools.MyTransactionArgv, dapp: BFChainCore.DAppJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore, newDAppid?: string): Promise<DAppTransaction>;
}
export declare const myDApp: MyDApp;
export {};
