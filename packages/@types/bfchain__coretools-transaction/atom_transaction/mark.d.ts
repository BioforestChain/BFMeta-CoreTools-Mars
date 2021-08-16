import { TransactionBase } from "./_txbase";
import { MarkTransaction, BFChainCore } from "@bfchain/core";
declare class MyMark extends TransactionBase<MarkTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.MarkAssetJSON, bfchainCore: BFChainCore): Promise<MarkTransaction>;
    generateMark(argv: BFChainCoreTools.MyTransactionArgv, mark: BFChainCore.MarkJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<MarkTransaction>;
}
export declare const myMark: MyMark;
export {};
