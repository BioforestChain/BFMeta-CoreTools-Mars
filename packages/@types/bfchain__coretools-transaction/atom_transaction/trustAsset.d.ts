import { TransactionBase } from "./_txbase";
import { TrustAssetTransaction, BFChainCore } from "@bfchain/core";
declare class MyTrustAsset extends TransactionBase<TrustAssetTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.TrustAssetAssetJSON, bfchainCore: BFChainCore): Promise<TrustAssetTransaction>;
    generateTrustAsset(argv: BFChainCoreTools.MyTransactionArgv, trustAsset: BFChainCore.TrustAssetJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<TrustAssetTransaction>;
}
export declare const myTrustAsset: MyTrustAsset;
export {};
