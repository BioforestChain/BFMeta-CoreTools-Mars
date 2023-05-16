import { TransactionBase } from "./_txbase";
import { PromiseResolveTransaction, BFChainCore } from "@bfchain/core";
declare class MyPromiseResolve extends TransactionBase<PromiseResolveTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.PromiseResolveAssetJSON, bfchainCore: BFChainCore): Promise<PromiseResolveTransaction>;
    generatePromiseResolve(argv: BFChainCoreTools.MyTransactionArgv, resolve: BFChainCore.PromiseResolveJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<PromiseResolveTransaction>;
}
export declare const myPromiseResolve: MyPromiseResolve;
export {};
