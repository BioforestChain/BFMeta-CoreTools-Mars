import { TransactionBase } from "./_txbase";
import { SignForAssetTransaction, BFChainCore } from "@bfchain/core";
declare class MySignForAsset extends TransactionBase<SignForAssetTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.SignForAssetAssetJSON, bfchainCore: BFChainCore): Promise<SignForAssetTransaction>;
    generateSignForAsset(argv: BFChainCoreTools.MyTransactionArgv, signForAsset: BFChainCore.SignForAssetJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<SignForAssetTransaction>;
}
export declare const mySignForAsset: MySignForAsset;
export {};
