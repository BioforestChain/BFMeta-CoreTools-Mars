import { TransactionBase } from "./_txbase";
import { GrabAnyTransaction, BFChainCore } from "@bfchain/core";
declare class MyGrabAny extends TransactionBase<GrabAnyTransaction> {
    private __calcGrabAssetNumber;
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.GrabAnyAssetJSON, bfchainCore: BFChainCore): Promise<GrabAnyTransaction>;
    generateGrabAny(argv: BFChainCoreTools.MyTransactionArgv, grabAny: BFChainCore.GrabAnyJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore, ciphertext?: string): Promise<GrabAnyTransaction>;
}
export declare const myGrabAny: MyGrabAny;
export {};
