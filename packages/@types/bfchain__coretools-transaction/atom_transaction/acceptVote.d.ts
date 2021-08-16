import { TransactionBase } from "./_txbase";
import { AcceptVoteTransaction, BFChainCore } from "@bfchain/core";
declare class MyAcceptVote extends TransactionBase<AcceptVoteTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.AcceptVoteAssetJSON, bfchainCore: BFChainCore): Promise<AcceptVoteTransaction>;
    generateAcceptVote(argv: BFChainCoreTools.MyTransactionArgv, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<AcceptVoteTransaction>;
}
export declare const myAcceptVote: MyAcceptVote;
export {};
