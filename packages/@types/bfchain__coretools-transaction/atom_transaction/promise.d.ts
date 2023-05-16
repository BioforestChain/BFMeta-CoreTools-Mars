import { TransactionBase } from "./_txbase";
import { PromiseTransaction, BFChainCore } from "@bfchain/core";
declare class MyPromise extends TransactionBase<PromiseTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.PromiseAssetJSON, bfchainCore: BFChainCore): Promise<PromiseTransaction>;
    generatePromise(argv: BFChainCoreTools.MyTransactionArgv, promise: BFChainCore.PromiseJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<PromiseTransaction>;
}
export declare const myPromise: MyPromise;
export {};
