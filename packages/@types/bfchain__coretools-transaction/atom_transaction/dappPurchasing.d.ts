import { TransactionBase } from "./_txbase";
import { DAppPurchasingTransaction, BFChainCore } from "@bfchain/core";
declare class MyDAppPurchasing extends TransactionBase<DAppPurchasingTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.DAppPurchasingAssetJSON, bfchainCore: BFChainCore): Promise<DAppPurchasingTransaction>;
    generateDapppurchasing(argv: BFChainCoreTools.MyTransactionArgv, dappPurchasing: BFChainCore.DAppPurchasingJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<DAppPurchasingTransaction>;
}
export declare const myDAppPurchasing: MyDAppPurchasing;
export {};
