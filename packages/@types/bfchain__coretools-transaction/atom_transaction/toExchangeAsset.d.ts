import { TransactionBase } from "./_txbase";
import { ToExchangeAssetTransaction, BFChainCore } from "@bfchain/core";
declare class MyToExchangeAsset extends TransactionBase<ToExchangeAssetTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.ToExchangeAssetAssetJSON, bfchainCore: BFChainCore): Promise<ToExchangeAssetTransaction>;
    generateToExchangeAsset(argv: BFChainCoreTools.MyTransactionArgv, toExchangeAsset: BFChainCore.ToExchangeAssetJSON, ciphertexts: string[] | undefined, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<ToExchangeAssetTransaction>;
}
export declare const myToExchangeAsset: MyToExchangeAsset;
export {};
