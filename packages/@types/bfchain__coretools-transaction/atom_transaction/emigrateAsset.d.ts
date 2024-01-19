import { TransactionBase } from "./_txbase";
import { EmigrateAssetTransaction, BFChainCore } from "@bfchain/core";
declare class MyEmigrateAsset extends TransactionBase<EmigrateAssetTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.EmigrateAssetAssetJSON, bfchainCore: BFChainCore): Promise<EmigrateAssetTransaction>;
    generateEmigrateAsset(argv: BFChainCoreTools.MyTransactionArgv, emigrateAsset: BFChainCore.EmigrateAssetJSON, bfchainCore: BFChainCore): Promise<EmigrateAssetTransaction>;
}
export declare const myEmigrateAsset: MyEmigrateAsset;
export {};
