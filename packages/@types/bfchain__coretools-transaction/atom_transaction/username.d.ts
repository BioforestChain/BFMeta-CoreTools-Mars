import { TransactionBase } from "./_txbase";
import { UsernameTransaction, BFChainCore } from "@bfchain/core";
declare class MyUsername extends TransactionBase<UsernameTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.UsernameAssetJSON, bfchainCore: BFChainCore): Promise<UsernameTransaction>;
    generateUsername(argv: BFChainCoreTools.MyTransactionArgv, username: {
        alias: string;
    }, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<UsernameTransaction>;
}
export declare const myUsername: MyUsername;
export {};
