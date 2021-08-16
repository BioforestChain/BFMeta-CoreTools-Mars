import { TransactionBase } from "./_txbase";
import { DelegateTransaction, BFChainCore } from "@bfchain/core";
declare class MyDelegate extends TransactionBase<DelegateTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.AcceptVoteAssetJSON, bfchainCore: BFChainCore): Promise<DelegateTransaction>;
    generateDelegate(argv: BFChainCoreTools.MyTransactionArgv, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<DelegateTransaction>;
}
export declare const myDelegate: MyDelegate;
export {};
