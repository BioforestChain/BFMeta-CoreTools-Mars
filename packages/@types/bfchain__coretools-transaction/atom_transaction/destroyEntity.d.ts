import { TransactionBase } from "./_txbase";
import { DestroyEntityTransaction, BFChainCore } from "@bfchain/core";
declare class MyDestroyEntity extends TransactionBase<DestroyEntityTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.DestroyEntityAssetJSON, bfchainCore: BFChainCore): Promise<DestroyEntityTransaction>;
    generateDestroyEntity(argv: BFChainCoreTools.MyTransactionArgv, destroyEntity: BFChainCore.DestroyEntityJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<DestroyEntityTransaction>;
}
export declare const myDestroyEntity: MyDestroyEntity;
export {};
