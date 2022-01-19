import { TransactionBase } from "./_txbase";
import { IssueEntityFactoryTransactionV1, BFChainCore } from "@bfchain/core";
declare class MyIssueEntityFactoryV1 extends TransactionBase<IssueEntityFactoryTransactionV1> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.IssueEntityFactoryAssetJSON, bfchainCore: BFChainCore): Promise<IssueEntityFactoryTransactionV1>;
    generateEntityFactory(argv: BFChainCoreTools.MyTransactionArgv, issueEntityFactory: BFChainCore.IssueEntityFactoryJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<IssueEntityFactoryTransactionV1>;
}
export declare const myIssueEntityFactoryV1: MyIssueEntityFactoryV1;
export {};
