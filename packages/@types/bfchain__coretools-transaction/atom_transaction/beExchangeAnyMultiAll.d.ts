import { TransactionBase } from "./_txbase";
import { BeExchangeAnyMultiAllTransaction, BFChainCore } from "@bfchain/core";
declare class MyBeExchangeAnyMultiAll extends TransactionBase<BeExchangeAnyMultiAllTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: {
        beExchangeAnyMultiAll: BFChainCore.BeExchangeAnyMultiAllJSON;
    }, bfchainCore: BFChainCore): Promise<BeExchangeAnyMultiAllTransaction>;
    generateBeExchangeAnyMultiAll(argv: BFChainCoreTools.MyTransactionArgv, beExchangeAnyMultiAll: BFChainCore.BeExchangeAnyMultiAllJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore, ciphertext?: string): Promise<BeExchangeAnyMultiAllTransaction>;
}
export declare const myBeExchangeAnyMultiAll: MyBeExchangeAnyMultiAll;
export {};
