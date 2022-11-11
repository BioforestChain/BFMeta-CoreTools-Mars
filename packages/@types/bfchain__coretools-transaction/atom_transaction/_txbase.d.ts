import type { BFChainCore } from "@bfchain/core";
export declare abstract class TransactionBase<T extends BFChainCore.Transaction> {
    getPowInfo(bfchainCore: BFChainCore, applyBlockHeight: number, accountPowInfo: BFChainCoreTools.AccountPowInfoModel): {
        count: number;
        participation: string;
    } | undefined;
    private getKeypairFromSecret;
    private getSecondKeypairFromSecretAndSecondSecret;
    getAccountBySecretAndSecondSecret(bfchainCore: BFChainCore, secret: string, secondSecretInfo?: BFChainCoreTools.SecondSecretInfo): Promise<{
        address: string;
        publicKey: string;
        keypair: BFChainCore.Keypair;
        secondPublicKey: string | undefined;
        secondKeypair: BFChainCore.Keypair | undefined;
    }>;
    getTransactionBody(argv: {
        version: number;
        subEnvParams?: BFChainCore.SubEnvironmentParametersJSON;
        type: string;
        senderId: string;
        senderPublicKey: string;
        senderSecondPublicKey?: string;
        maxFee: string;
        recipientId?: string;
        rangeType: BFChainCoreTools.RANGE_TYPE;
        range: string[];
        timestamp: number;
        remark?: {
            [key: string]: string;
        };
        dappid: string;
        lns: string;
        fromMagic: string;
        toMagic: string;
        storage?: BFChainCore.TransactionStorageJSON;
        fee: string;
        sourceIP: string;
        applyBlockHeight: number;
        effectiveBlockHeight: number;
    }): BFChainCore.TxBodyJSON;
    getCiphertextSignature(ciphertext: string, senderId: string, transactionSubId: string, bfchainCore: BFChainCore): Promise<BFChainCore.AccountSignatureJSON>;
    abstract getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.GetTransactionAssetJSON<T>, bfchainCore: BFChainCore): Promise<T>;
    parseBytesToSomeTransaction(bytes: Uint8Array, bfchainCore: BFChainCore, signature?: string, signSignature?: string): T;
    getBytesWithoutSign(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.GetTransactionAssetJSON<T>, bfchainCore: BFChainCore): Promise<Uint8Array>;
    getBytesWithSign(bytes: Uint8Array, signature: string, bfchainCore: BFChainCore): Uint8Array;
}
