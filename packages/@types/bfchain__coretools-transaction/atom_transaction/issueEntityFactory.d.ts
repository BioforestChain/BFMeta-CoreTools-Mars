import { TransactionBase } from "./_txbase";
import { IssueEntityFactoryTransaction, BFChainCore } from "@bfchain/core";
declare class MyIssueEntityFactory extends TransactionBase<IssueEntityFactoryTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.IssueEntityFactoryAssetJSON, bfchainCore: BFChainCore): Promise<IssueEntityFactoryTransaction>;
    generateEntityFactory(argv: BFChainCoreTools.MyTransactionArgv, issueEntityFactory: BFChainCore.IssueEntityFactoryJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<IssueEntityFactoryTransaction>;
}
export declare const myIssueEntityFactory: MyIssueEntityFactory;
export {};
