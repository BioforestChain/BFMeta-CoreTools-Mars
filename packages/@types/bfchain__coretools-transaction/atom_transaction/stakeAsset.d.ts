import { TransactionBase } from "./_txbase";
import { StakeAssetTransaction, BFChainCore } from "@bfchain/core";
declare class MyStakeAsset extends TransactionBase<StakeAssetTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.StakeAssetAssetJSON, bfchainCore: BFChainCore): Promise<StakeAssetTransaction>;
    generateStakeAsset(argv: BFChainCoreTools.MyTransactionArgv, stakeAsset: BFChainCore.StakeAssetJSON, bfchainCore: BFChainCore): Promise<StakeAssetTransaction>;
}
export declare const myStakeAsset: MyStakeAsset;
export {};
