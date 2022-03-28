import { TransactionBase } from "./_txbase";
import { IssueEntityMultiTransactionV1, BFChainCore } from "@bfchain/core";
declare class MyIssueEntityMultiV1 extends TransactionBase<IssueEntityMultiTransactionV1> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.IssueEntityMultiAssetV1JSON, bfchainCore: BFChainCore): Promise<IssueEntityMultiTransactionV1>;
    generateEntityMulti(argv: BFChainCoreTools.MyTransactionArgv, issueEntityMulti: BFChainCore.IssueEntityMultiV1JSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<IssueEntityMultiTransactionV1>;
}
export declare const myIssueEntityMultiV1: MyIssueEntityMultiV1;
export {};
