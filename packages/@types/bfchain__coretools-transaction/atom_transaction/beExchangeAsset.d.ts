import { TransactionBase } from "./_txbase";
import { BeExchangeAssetTransaction, BFChainCore } from "@bfchain/core";
declare class MyBeExchangeAsset extends TransactionBase<BeExchangeAssetTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.BeExchangeAssetAssetJSON, bfchainCore: BFChainCore): Promise<BeExchangeAssetTransaction>;
    private __calcBeExchangeNumber;
    generateBeExchangeAsset(argv: BFChainCoreTools.MyTransactionArgv, beExchangeAsset: BFChainCore.BeExchangeAssetJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore, ciphertext?: string): Promise<BeExchangeAssetTransaction>;
}
export declare const myBeExchangeAsset: MyBeExchangeAsset;
export {};
