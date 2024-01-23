import { TransactionBase } from "./_txbase";
import { IssueEntityMultiTransaction, BFChainCore } from "@bfchain/core";
declare class MyIssueEntityMulti extends TransactionBase<IssueEntityMultiTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.IssueEntityMultiAssetJSON, bfchainCore: BFChainCore): Promise<IssueEntityMultiTransaction>;
    generateEntityMulti(argv: BFChainCoreTools.MyTransactionArgv, issueEntityMulti: BFChainCore.IssueEntityMultiJSON, bfchainCore: BFChainCore): Promise<IssueEntityMultiTransaction>;
}
export declare const myIssueEntityMulti: MyIssueEntityMulti;
export {};
