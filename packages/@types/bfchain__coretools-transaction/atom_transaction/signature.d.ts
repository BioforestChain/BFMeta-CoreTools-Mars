import { TransactionBase } from "./_txbase";
import { SignatureTransaction, BFChainCore } from "@bfchain/core";
declare class MySignature extends TransactionBase<SignatureTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.SignatureAssetJSON, bfchainCore: BFChainCore): Promise<SignatureTransaction>;
    generateSignature(argv: BFChainCoreTools.MyTransactionArgv, signature: {
        publicKey: string;
    }, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore, newSecondSecretInfo?: BFChainCoreTools.SecondSecretInfo): Promise<SignatureTransaction>;
}
export declare const mySignature: MySignature;
export {};
