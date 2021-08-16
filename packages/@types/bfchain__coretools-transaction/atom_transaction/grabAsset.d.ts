import { TransactionBase } from "./_txbase";
import { GrabAssetTransaction, BFChainCore } from "@bfchain/core";
declare class MyGrabAsset extends TransactionBase<GrabAssetTransaction> {
    private __calcGrabAssetNumber;
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.GrabAssetAssetJSON, bfchainCore: BFChainCore): Promise<GrabAssetTransaction>;
    generateGrabAsset(argv: BFChainCoreTools.MyTransactionArgv, grabAsset: BFChainCore.GrabAssetJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore, ciphertext?: string): Promise<GrabAssetTransaction>;
}
export declare const myGrabAsset: MyGrabAsset;
export {};
