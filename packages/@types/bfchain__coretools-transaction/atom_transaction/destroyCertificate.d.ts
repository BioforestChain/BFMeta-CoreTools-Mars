import { TransactionBase } from "./_txbase";
import { DestroyCertificateTransaction, BFChainCore } from "@bfchain/core";
declare class MyDestroyCertificate extends TransactionBase<DestroyCertificateTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.DestroyCertificateAssetJSON, bfchainCore: BFChainCore): Promise<DestroyCertificateTransaction>;
    generateDestroyCertificate(argv: BFChainCoreTools.MyTransactionArgv, destroyCertificate: BFChainCore.DestroyCertificateJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<DestroyCertificateTransaction>;
}
export declare const myDestroyCertificate: MyDestroyCertificate;
export {};
