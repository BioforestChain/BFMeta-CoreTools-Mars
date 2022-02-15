import { TransactionBase } from "./_txbase";
import { TransferAnyTransaction, BFChainCore } from "@bfchain/core";
declare class MyTransferAny extends TransactionBase<TransferAnyTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.TransferAnyAssetJSON, bfchainCore: BFChainCore): Promise<TransferAnyTransaction>;
    generateTransferAny(argv: BFChainCoreTools.MyTransactionArgv, transferAny: BFChainCore.TransferAnyJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<TransferAnyTransaction>;
}
export declare const myTransferAny: MyTransferAny;
export {};
