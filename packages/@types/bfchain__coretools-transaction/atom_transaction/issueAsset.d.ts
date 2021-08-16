import { TransactionBase } from "./_txbase";
import { IssueAssetTransaction, BFChainCore } from "@bfchain/core";
declare class MyIssueAsset extends TransactionBase<IssueAssetTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.IssueAssetAssetJSON, bfchainCore: BFChainCore): Promise<IssueAssetTransaction>;
    generateAsset(argv: BFChainCoreTools.MyTransactionArgv, issueAsset: BFChainCore.IssueAssetJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<IssueAssetTransaction>;
}
export declare const myIssueAsset: MyIssueAsset;
export {};
