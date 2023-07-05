import { TransactionBase } from "./_txbase";
import { MultipleTransaction, BFChainCore } from "@bfchain/core";
declare class MyMultiple extends TransactionBase<MultipleTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.MultipleAssetJSON, bfchainCore: BFChainCore): Promise<MultipleTransaction>;
    generateMultiple(argv: BFChainCoreTools.MyTransactionArgv, multiple: BFChainCore.MultipleJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<MultipleTransaction>;
}
export declare const myMultiple: MyMultiple;
export {};
