import { TransactionBase } from "./_txbase";
import { IssueEntityTransactionV1, BFChainCore } from "@bfchain/core";
declare class MyIssueEntityV1 extends TransactionBase<IssueEntityTransactionV1> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.IssueEntityAssetV1JSON, bfchainCore: BFChainCore): Promise<IssueEntityTransactionV1>;
    generateEntity(argv: BFChainCoreTools.MyTransactionArgv, issueEntity: BFChainCore.IssueEntityV1JSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<IssueEntityTransactionV1>;
}
export declare const myIssueEntityV1: MyIssueEntityV1;
export {};
