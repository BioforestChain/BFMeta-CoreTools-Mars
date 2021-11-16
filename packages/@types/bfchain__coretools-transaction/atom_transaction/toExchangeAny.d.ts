import { TransactionBase } from "./_txbase";
import { ToExchangeAnyTransaction, BFChainCore } from "@bfchain/core";
declare class MyToExchangeAny extends TransactionBase<ToExchangeAnyTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.ToExchangeAnyAssetJSON, bfchainCore: BFChainCore): Promise<ToExchangeAnyTransaction>;
    generateToExchangeAny(argv: BFChainCoreTools.MyTransactionArgv, toExchangeAny: BFChainCore.ToExchangeAnyJSON, ciphertexts: string[] | undefined, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<ToExchangeAnyTransaction>;
}
export declare const myToExchangeAny: MyToExchangeAny;
export {};
