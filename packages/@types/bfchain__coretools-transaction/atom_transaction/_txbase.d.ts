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
        type: string;
        senderId: string;
        senderPublicKey: string;
        senderSecondPublicKey?: string;
        recipientId?: string;
        rangeType: BFChainCoreTools.RANGE_TYPE;
        range: string[];
        timestamp: number;
        fee: string;
        remark?: {
            [key: string]: string;
        };
        dappid: string;
        lns: string;
        sourceIP: string;
        fromMagic: string;
        toMagic: string;
        applyBlockHeight: number;
        effectiveBlockHeight: number;
        storage?: BFChainCore.TransactionStorageJSON;
    }): BFChainCore.TxBodyJSON;
    getCiphertextSignature(ciphertext: string, senderId: string, transactionSignature: string, bfchainCore: BFChainCore): Promise<BFChainCore.AccountSignatureJSON>;
    abstract getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.GetTransactionAssetJSON<T>, bfchainCore: BFChainCore): Promise<T>;
    parseBytesToSomeTransaction(bytes: Uint8Array, bfchainCore: BFChainCore, signature?: string, signSignature?: string): T;
    getBytesWithoutSign(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.GetTransactionAssetJSON<T>, bfchainCore: BFChainCore): Promise<Uint8Array>;
    getBytesWithSign(bytes: Uint8Array, signature: string, bfchainCore: BFChainCore): Uint8Array;
}
