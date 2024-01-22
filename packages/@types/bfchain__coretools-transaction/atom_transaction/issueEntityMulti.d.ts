import { TransactionBase } from "./_txbase";
import { IssueEntityMultiTransaction, BFChainCore } from "@bfchain/core";
declare class MyIssueEntityMultiV1 extends TransactionBase<IssueEntityMultiTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.IssueEntityMultiAssetJSON, bfchainCore: BFChainCore): Promise<IssueEntityMultiTransaction>;
    generateEntityMulti(argv: BFChainCoreTools.MyTransactionArgv, issueEntityMulti: BFChainCore.IssueEntityMultiJSON, bfchainCore: BFChainCore): Promise<IssueEntityMultiTransaction>;
}
export declare const myIssueEntityMultiV1: MyIssueEntityMultiV1;
export {};
