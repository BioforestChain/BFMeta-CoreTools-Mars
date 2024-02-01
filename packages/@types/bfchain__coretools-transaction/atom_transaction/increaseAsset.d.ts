import { TransactionBase } from "./_txbase";
import { IncreaseAssetTransaction, BFChainCore } from "@bfchain/core";
declare class MyIncreaseAsset extends TransactionBase<IncreaseAssetTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.IncreaseAssetAssetJSON, bfchainCore: BFChainCore): Promise<IncreaseAssetTransaction>;
    generateIncreaseAsset(argv: BFChainCoreTools.MyTransactionArgv, increaseAsset: BFChainCore.IncreaseAssetJSON, bfchainCore: BFChainCore): Promise<IncreaseAssetTransaction>;
}
export declare const myIncreaseAsset: MyIncreaseAsset;
export {};
