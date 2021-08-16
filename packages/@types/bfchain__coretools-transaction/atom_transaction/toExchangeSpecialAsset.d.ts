import { TransactionBase } from "./_txbase";
import { ToExchangeSpecialAssetTransaction, BFChainCore } from "@bfchain/core";
declare class MyToExchangeSpecialAsset extends TransactionBase<ToExchangeSpecialAssetTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.ToExchangeSpecialAssetAssetJSON, bfchainCore: BFChainCore): Promise<ToExchangeSpecialAssetTransaction>;
    generateToExchangeSpecialAsset(argv: BFChainCoreTools.MyTransactionArgv, toExchangeSpecialAsset: BFChainCore.ToExchangeSpecialAssetJSON, ciphertexts: string[] | undefined, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<ToExchangeSpecialAssetTransaction>;
}
export declare const myToExchangeSpecialAsset: MyToExchangeSpecialAsset;
export {};
