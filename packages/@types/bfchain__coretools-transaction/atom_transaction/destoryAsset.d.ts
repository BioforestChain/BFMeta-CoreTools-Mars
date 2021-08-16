import { TransactionBase } from "./_txbase";
import { DestoryAssetTransaction, BFChainCore } from "@bfchain/core";
declare class MyDestoryAsset extends TransactionBase<DestoryAssetTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.DestoryAssetAssetJSON, bfchainCore: BFChainCore): Promise<DestoryAssetTransaction>;
    generateDestoryAsset(argv: BFChainCoreTools.MyTransactionArgv, destoryAsset: BFChainCore.DestoryAssetJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<DestoryAssetTransaction>;
}
export declare const myDestoryAsset: MyDestoryAsset;
export {};
