import { TransactionBase } from "./_txbase";
import { GiftAnyTransaction, BFChainCore } from "@bfchain/core";
declare class MyGiftAny extends TransactionBase<GiftAnyTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.GiftAnyAssetJSON, bfchainCore: BFChainCore): Promise<GiftAnyTransaction>;
    generateGiftAny(argv: BFChainCoreTools.MyTransactionArgv, giftAny: BFChainCore.GiftAnyJSON, ciphertexts: string[] | undefined, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<GiftAnyTransaction>;
}
export declare const myGiftAny: MyGiftAny;
export {};
