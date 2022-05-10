import { TransactionBase } from "./_txbase";
import { BeExchangeAnyMultiTransaction, BFChainCore } from "@bfchain/core";
declare class MyBeExchangeAnyMulti extends TransactionBase<BeExchangeAnyMultiTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: {
        beExchangeAnyMulti: BFChainCore.BeExchangeAnyMultiJSON;
    }, bfchainCore: BFChainCore): Promise<BeExchangeAnyMultiTransaction>;
    private __calcBeExchangeAssetPrealnum;
    generateBeExchangeAnyMulti(argv: BFChainCoreTools.MyTransactionArgv, beExchangeAnyMulti: BFChainCore.BeExchangeAnyMultiJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore, ciphertext?: string): Promise<BeExchangeAnyMultiTransaction>;
}
export declare const myBeExchangeAnyMulti: MyBeExchangeAnyMulti;
export {};
