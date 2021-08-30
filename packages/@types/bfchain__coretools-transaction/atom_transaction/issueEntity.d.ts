import { TransactionBase } from "./_txbase";
import { IssueEntityTransaction, BFChainCore } from "@bfchain/core";
declare class MyIssueEntity extends TransactionBase<IssueEntityTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.IssueEntityAssetJSON, bfchainCore: BFChainCore): Promise<IssueEntityTransaction>;
    generateEntity(argv: BFChainCoreTools.MyTransactionArgv, issueEntity: BFChainCore.IssueEntityJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<IssueEntityTransaction>;
}
export declare const myIssueEntity: MyIssueEntity;
export {};
