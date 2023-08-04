import { TransactionBase } from "./_txbase";
import { GrabAssetTransaction, BFChainCore } from "@bfchain/core";
declare class MyGrabAsset extends TransactionBase<GrabAssetTransaction> {
    private __calcGrabAssetNumber;
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: {
        grabAsset: Omit<BFChainCore.GrabAssetJSON, "amount"> & {
            amount?: string;
        };
    }, bfchainCore: BFChainCore): Promise<GrabAssetTransaction>;
    generateGrabAsset(argv: BFChainCoreTools.MyTransactionArgv, grabAsset: Omit<BFChainCore.GrabAssetJSON, "amount"> & {
        amount?: string;
    }, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore, ciphertext?: string): Promise<GrabAssetTransaction>;
}
export declare const myGrabAsset: MyGrabAsset;
export {};
