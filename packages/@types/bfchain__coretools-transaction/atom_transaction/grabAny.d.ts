import { TransactionBase } from "./_txbase";
import { GrabAnyTransaction, BFChainCore } from "@bfchain/core";
declare class MyGrabAny extends TransactionBase<GrabAnyTransaction> {
    private __calcGrabAssetNumber;
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: {
        grabAny: Omit<BFChainCore.GrabAnyJSON, "amount"> & {
            amount?: string;
        };
    }, bfchainCore: BFChainCore): Promise<GrabAnyTransaction>;
    generateGrabAny(argv: BFChainCoreTools.MyTransactionArgv, grabAny: Omit<BFChainCore.GrabAnyJSON, "amount"> & {
        amount?: string;
    }, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore, ciphertext?: string): Promise<GrabAnyTransaction>;
}
export declare const myGrabAny: MyGrabAny;
export {};
