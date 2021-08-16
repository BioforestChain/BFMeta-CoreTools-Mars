import { TransactionBase } from "./_txbase";
import { ImmigrateAssetTransaction, BFChainCore } from "@bfchain/core";
declare class MyImmigrateAsset extends TransactionBase<ImmigrateAssetTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.ImmigrateAssetAssetJSON, bfchainCore: BFChainCore): Promise<ImmigrateAssetTransaction>;
    generateImmigrateAsset(argv: BFChainCoreTools.MyTransactionArgv, immigrateAsset: BFChainCore.ImmigrateAssetJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<ImmigrateAssetTransaction>;
}
export declare const myImmigrateAsset: MyImmigrateAsset;
export {};
