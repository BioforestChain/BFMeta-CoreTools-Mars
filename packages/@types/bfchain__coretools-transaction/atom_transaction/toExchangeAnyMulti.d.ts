import { TransactionBase } from "./_txbase";
import { ToExchangeAnyMultiTransaction, BFChainCore } from "@bfchain/core";
declare class MyToExchangeAnyMulti extends TransactionBase<ToExchangeAnyMultiTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.ToExchangeAnyMultiAssetJSON, bfchainCore: BFChainCore): Promise<ToExchangeAnyMultiTransaction>;
    generateToExchangeAnyMulti(argv: BFChainCoreTools.MyTransactionArgv, toExchangeAnyMulti: BFChainCore.ToExchangeAnyMultiJSON, ciphertexts: string[] | undefined, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<ToExchangeAnyMultiTransaction>;
}
export declare const myToExchangeAnyMulti: MyToExchangeAnyMulti;
export {};
