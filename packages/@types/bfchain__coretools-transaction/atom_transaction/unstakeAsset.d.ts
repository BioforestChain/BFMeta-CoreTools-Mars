import { TransactionBase } from "./_txbase";
import { UnstakeAssetTransaction, BFChainCore } from "@bfchain/core";
declare class MyUnstakeAsset extends TransactionBase<UnstakeAssetTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.UnstakeAssetAssetJSON, bfchainCore: BFChainCore): Promise<UnstakeAssetTransaction>;
    generateUnstakeAsset(argv: BFChainCoreTools.MyTransactionArgv, unstakeAsset: BFChainCore.UnstakeAssetJSON, bfchainCore: BFChainCore): Promise<UnstakeAssetTransaction>;
}
export declare const myUnstakeAsset: MyUnstakeAsset;
export {};
