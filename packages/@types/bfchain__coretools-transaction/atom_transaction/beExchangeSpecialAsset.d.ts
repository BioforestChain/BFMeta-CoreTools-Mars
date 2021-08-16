import { TransactionBase } from "./_txbase";
import { BeExchangeSpecialAssetTransaction, BFChainCore } from "@bfchain/core";
declare class MyBeExchangeSpecialAsset extends TransactionBase<BeExchangeSpecialAssetTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.BeExchangeSpecialAssetAssetJSON, bfchainCore: BFChainCore): Promise<BeExchangeSpecialAssetTransaction>;
    generateBeExchangeSpecialAsset(argv: BFChainCoreTools.MyTransactionArgv, beExchangeSpecialAsset: BFChainCore.BeExchangeSpecialAssetJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore, ciphertext?: string): Promise<BeExchangeSpecialAssetTransaction>;
}
export declare const myBeExchangeSpecialAsset: MyBeExchangeSpecialAsset;
export {};
