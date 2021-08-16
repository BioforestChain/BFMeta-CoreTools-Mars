import { TransactionBase } from "./_txbase";
import { SetLnsManagerTransaction, BFChainCore } from "@bfchain/core";
declare class MySetLnsManager extends TransactionBase<SetLnsManagerTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.SetLnsManagerAssetJSON, bfchainCore: BFChainCore): Promise<SetLnsManagerTransaction>;
    generateSetLnsManager(argv: BFChainCoreTools.MyTransactionArgv, lnsManager: BFChainCore.SetLnsManagerJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<SetLnsManagerTransaction>;
}
export declare const mySetLnsManager: MySetLnsManager;
export {};
