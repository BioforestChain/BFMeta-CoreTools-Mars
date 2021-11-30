import { TransactionBase } from "./_txbase";
import { BeExchangeAnyTransaction, BFChainCore } from "@bfchain/core";
declare class MyBeExchangeAny extends TransactionBase<BeExchangeAnyTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.BeExchangeAnyAssetJSON, bfchainCore: BFChainCore): Promise<BeExchangeAnyTransaction>;
    private __calcBeExchangeAssetPrealnum;
    generateBeExchangeAny(argv: BFChainCoreTools.MyTransactionArgv, beExchangeAny: BFChainCore.BeExchangeAnyJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore, ciphertext?: string): Promise<BeExchangeAnyTransaction>;
}
export declare const myBeExchangeAny: MyBeExchangeAny;
export {};
