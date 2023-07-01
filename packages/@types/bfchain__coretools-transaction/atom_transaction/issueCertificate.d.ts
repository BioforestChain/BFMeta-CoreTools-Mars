import { TransactionBase } from "./_txbase";
import { IssueCertificateTransaction, BFChainCore } from "@bfchain/core";
declare class MyIssueCertificate extends TransactionBase<IssueCertificateTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.IssueCertificateAssetJSON, bfchainCore: BFChainCore): Promise<IssueCertificateTransaction>;
    generateCertificate(argv: BFChainCoreTools.MyTransactionArgv, issueCertificate: BFChainCore.IssueCertificateJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<IssueCertificateTransaction>;
}
export declare const myIssueCertificate: MyIssueCertificate;
export {};
