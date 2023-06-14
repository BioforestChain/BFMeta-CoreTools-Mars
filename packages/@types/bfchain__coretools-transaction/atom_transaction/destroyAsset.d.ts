import { TransactionBase } from "./_txbase";
import { DestroyAssetTransaction, BFChainCore } from "@bfchain/core";
declare class MyDestroyAsset extends TransactionBase<DestroyAssetTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.DestroyAssetAssetJSON, bfchainCore: BFChainCore): Promise<DestroyAssetTransaction>;
    generateDestroyAsset(argv: BFChainCoreTools.MyTransactionArgv, destroyAsset: BFChainCore.DestroyAssetJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<DestroyAssetTransaction>;
}
export declare const myDestroyAsset: MyDestroyAsset;
export {};
