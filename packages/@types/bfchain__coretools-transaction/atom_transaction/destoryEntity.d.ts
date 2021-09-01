import { TransactionBase } from "./_txbase";
import { DestoryEntityTransaction, BFChainCore } from "@bfchain/core";
declare class MyDestoryEntity extends TransactionBase<DestoryEntityTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.DestoryEntityAssetJSON, bfchainCore: BFChainCore): Promise<DestoryEntityTransaction>;
    generateDestoryEntity(argv: BFChainCoreTools.MyTransactionArgv, destoryEntity: BFChainCore.DestoryEntityJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<DestoryEntityTransaction>;
}
export declare const myDestoryEntity: MyDestoryEntity;
export {};
