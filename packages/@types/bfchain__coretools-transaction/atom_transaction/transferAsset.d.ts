import { TransactionBase } from "./_txbase";
import { TransferAssetTransaction, BFChainCore } from "@bfchain/core";
declare class MyTransferAsset extends TransactionBase<TransferAssetTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.TransferAssetAssetJSON, bfchainCore: BFChainCore): Promise<TransferAssetTransaction>;
    generateTransferAsset(argv: BFChainCoreTools.MyTransactionArgv, transferAsset: {
        sourceChainMagic: string;
        sourceChainName: string;
        assetType: string;
        amount: string;
    }, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<TransferAssetTransaction>;
}
export declare const myTransferAsset: MyTransferAsset;
export {};
