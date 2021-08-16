import { TransactionBase } from "./_txbase";
import { RejectVoteTransaction, BFChainCore } from "@bfchain/core";
declare class MyRejectVote extends TransactionBase<RejectVoteTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.RejectVoteAssetJSON, bfchainCore: BFChainCore): Promise<RejectVoteTransaction>;
    generateRejectVote(argv: BFChainCoreTools.MyTransactionArgv, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<RejectVoteTransaction>;
}
export declare const myRejectVote: MyRejectVote;
export {};
