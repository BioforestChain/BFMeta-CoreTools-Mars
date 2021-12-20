import { TransactionBase } from "./_txbase";
import { BeExchangeAssetTransaction, BFChainCore } from "@bfchain/core";
declare class MyBeExchangeAsset extends TransactionBase<BeExchangeAssetTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: {
        beExchangeAsset: Omit<BFChainCore.BeExchangeAssetJSON, "beExchangeNumber"> & {
            beExchangeNumber?: string;
        };
    }, bfchainCore: BFChainCore): Promise<BeExchangeAssetTransaction>;
    private __calcBeExchangeNumber;
    generateBeExchangeAsset(argv: BFChainCoreTools.MyTransactionArgv, beExchangeAsset: Omit<BFChainCore.BeExchangeAssetJSON, "beExchangeNumber"> & {
        beExchangeNumber?: string;
    }, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore, ciphertext?: string): Promise<BeExchangeAssetTransaction>;
}
export declare const myBeExchangeAsset: MyBeExchangeAsset;
export {};
