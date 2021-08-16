import { TransactionBase } from "./_txbase";
import { VoteTransaction, BFChainCore } from "@bfchain/core";
declare class MyVote extends TransactionBase<VoteTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.VoteAssetJSON, bfchainCore: BFChainCore): Promise<VoteTransaction>;
    generateVote(argv: BFChainCoreTools.MyTransactionArgv, vote: BFChainCore.VoteJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<VoteTransaction>;
}
export declare const myVote: MyVote;
export {};
