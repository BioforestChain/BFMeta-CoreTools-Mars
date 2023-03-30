import { TransactionBase } from "./_txbase";
import { ToExchangeAnyMultiAllTransaction, BFChainCore } from "@bfchain/core";
declare class MyToExchangeAnyMultiAll extends TransactionBase<ToExchangeAnyMultiAllTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.ToExchangeAnyMultiAllAssetJSON, bfchainCore: BFChainCore): Promise<ToExchangeAnyMultiAllTransaction>;
    generateToExchangeAnyMultiAll(argv: BFChainCoreTools.MyTransactionArgv, toExchangeAnyMultiAll: BFChainCore.ToExchangeAnyMultiAllJSON, ciphertexts: string[] | undefined, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<ToExchangeAnyMultiAllTransaction>;
}
export declare const myToExchangeAnyMultiAll: MyToExchangeAnyMultiAll;
export {};
