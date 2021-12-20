import { TransactionBase } from "./_txbase";
import { BeExchangeAnyTransaction, BFChainCore } from "@bfchain/core";
declare class MyBeExchangeAny extends TransactionBase<BeExchangeAnyTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: {
        beExchangeAny: Omit<BFChainCore.BeExchangeAnyJSON, "beExchangeAssetPrealnum"> & {
            beExchangeAssetPrealnum?: string;
        };
    }, bfchainCore: BFChainCore): Promise<BeExchangeAnyTransaction>;
    private __calcBeExchangeAssetPrealnum;
    generateBeExchangeAny(argv: BFChainCoreTools.MyTransactionArgv, beExchangeAny: Omit<BFChainCore.BeExchangeAnyJSON, "beExchangeAssetPrealnum"> & {
        beExchangeAssetPrealnum?: string;
    }, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore, ciphertext?: string): Promise<BeExchangeAnyTransaction>;
}
export declare const myBeExchangeAny: MyBeExchangeAny;
export {};
