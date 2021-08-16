import { TransactionBase } from "./_txbase";
import { SetLnsRecordValueTransaction, BFChainCore } from "@bfchain/core";
declare class MySetLnsRecordValue extends TransactionBase<SetLnsRecordValueTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.SetLnsRecordValueAssetJSON, bfchainCore: BFChainCore): Promise<SetLnsRecordValueTransaction>;
    generateSetLnsRecordValue(argv: BFChainCoreTools.MyTransactionArgv, lnsRecordValue: BFChainCore.SetLnsRecordValueJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<SetLnsRecordValueTransaction>;
}
export declare const mySetLnsRecordValue: MySetLnsRecordValue;
export {};
