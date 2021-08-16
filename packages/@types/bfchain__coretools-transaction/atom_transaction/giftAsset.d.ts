import { TransactionBase } from "./_txbase";
import { GiftAssetTransaction, BFChainCore } from "@bfchain/core";
declare class MyGiftAsset extends TransactionBase<GiftAssetTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.GiftAssetAssetJSON, bfchainCore: BFChainCore): Promise<GiftAssetTransaction>;
    generateGiftAsset(argv: BFChainCoreTools.MyTransactionArgv, giftAsset: BFChainCore.GiftAssetJSON, ciphertexts: string[] | undefined, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<GiftAssetTransaction>;
}
export declare const myGiftAsset: MyGiftAsset;
export {};
