import { RANGE_TYPE, BFChainCore } from "@bfchain/core";
import { parseHexToArrayBuffer } from "@bfchain/util";

export type MyTransactionArgv = {
    secret: string;
    secondSecret?: string;
    recipientId?: string;
    rangeType?: RANGE_TYPE;
    range?: string[];
    timestamp: number;
    fee: string;
    applyBlockHeight: number;
    remark?: string;
    dappid?: string;
    lns?: string;
    sourceIP?: string;
    fromMagic?: string;
    toMagic?: string;
    numberOfEffectiveBlocks?: number;
    storage?: {
        key: string;
        value: string;
    };
};

export abstract class TransactionBase {
    getPowInfo(bfchainCore: BFChainCore, applyBlockHeight: number, accountPowInfo: BFChainGenesisBlock.AccountPowInfoModel) {
        const curRound = bfchainCore.blockHelper.calcRoundByHeight(applyBlockHeight);
        let equity = "0";
        if (curRound - 1 === accountPowInfo.round) {
            equity = accountPowInfo.equity;
        }
        return applyBlockHeight > bfchainCore.config.powOfWorkExemptionBlocks
            ? {
                  count: accountPowInfo.txCount + 1,
                  participation: equity,
              }
            : undefined;
    }

    getVersion() {
        return 1;
    }

    private getKeypairFromSecret(bfchainCore: BFChainCore, secret: string) {
        return bfchainCore.accountBaseHelper.createSecretKeypair(secret);
    }

    private getSecondKeypairFromSecretAndSecondSecret(bfchainCore: BFChainCore, secret: string, secondSecret: string) {
        return bfchainCore.accountBaseHelper.createSecondSecretKeypair(secret, secondSecret);
    }

    getAccountBySecretAndSecondSecret(bfchainCore: BFChainCore, secret: string, secondSecret?: string) {
        const keypair = this.getKeypairFromSecret(bfchainCore, secret);
        const secondKeypair = secondSecret ? this.getSecondKeypairFromSecretAndSecondSecret(bfchainCore, secret, secondSecret) : undefined;
        const publicKey = keypair.publicKey.toString("hex");
        const secondPublicKey = secondKeypair ? secondKeypair.publicKey.toString("hex") : undefined;
        const address = bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
        return {
            address,
            publicKey,
            keypair,
            secondPublicKey,
            secondKeypair,
        };
    }

    getTransactionBody(argv: {
        version: number;
        type: string;
        senderId: string;
        senderPublicKey: string;
        senderSecondPublicKey?: string;
        recipientId?: string;
        rangeType: RANGE_TYPE;
        range: string[];
        timestamp: number;
        fee: string;
        remark: string;
        dappid: string;
        lns: string;
        sourceIP: string;
        fromMagic: string;
        toMagic: string;
        applyBlockHeight: number;
        numberOfEffectiveBlocks: number;
        storage?: BFChainCore.TransactionStorageJSON;
    }) {
        const txBody: BFChainCore.TxBodyJSON = {
            version: argv.version,
            type: argv.type, // 交易类型
            senderId: argv.senderId, // 发起者地址
            senderPublicKey: argv.senderPublicKey, // 发起者公钥
            senderSecondPublicKey: argv.senderSecondPublicKey, // 发起者二次公钥
            recipientId: argv.recipientId,
            rangeType: argv.rangeType,
            range: argv.range, // 接收账户地址
            timestamp: argv.timestamp, // 生成交易时间戳
            fee: argv.fee, // 交易手续费
            remark: argv.remark
                ? {
                      remark: argv.remark,
                  }
                : {}, // 交易备注，任意信息
            dappid: argv.dappid, // 交易所属的 dappid
            lns: argv.lns,
            sourceIP: argv.sourceIP, // 交易来源 ip
            fromMagic: argv.fromMagic, // 交易来源链的 magic
            toMagic: argv.toMagic, // 交易去往链的 magic
            applyBlockHeight: argv.applyBlockHeight, // 交易发起高度
            numberOfEffectiveBlocks: argv.numberOfEffectiveBlocks, // 交易有效区块数量
            storage: argv.storage,
        };
        argv.numberOfEffectiveBlocks && (txBody.numberOfEffectiveBlocks = argv.numberOfEffectiveBlocks);
        return txBody;
    }

    getThirdPartySignature(
        thirdParty: { secret: string; secondSecret?: string },
        senderId: string,
        recipientId: string,
        transactionSignature: string,
        bfchainCore: BFChainCore
    ) {
        const { secret, secondSecret } = thirdParty;
        const transactionSignatureBuffer = parseHexToArrayBuffer(transactionSignature);
        const accountKeypair = bfchainCore.accountBaseHelper.createSecretKeypair(secret);
        const signature = bfchainCore.transactionHelper.thirdPartySignature({
            secretKeyBuffer: accountKeypair.secretKey,
            transactionSignatureBuffer,
            senderId,
            recipientId,
        });
        const thirdPartySignature: BFChainCore.AccountSignatureJSON = {
            publicKey: accountKeypair.publicKey.toString("hex"),
            signature: signature.toString("hex"),
        };
        if (secondSecret) {
            const accountSecondKeypair = bfchainCore.accountBaseHelper.createSecondSecretKeypair(secret, secondSecret);
            const signSignature = bfchainCore.transactionHelper.thirdPartySignature({
                secretKeyBuffer: accountSecondKeypair.secretKey,
                transactionSignatureBuffer,
                senderId,
                recipientId,
                thirdPartySignatureBuffer: signature,
            });
            thirdPartySignature.secondPublicKey = accountSecondKeypair.publicKey.toString("hex");
            thirdPartySignature.signSignature = signSignature.toString("hex");
        }
        return thirdPartySignature;
    }

    getCiphertextSignature(ciphertext: string, senderId: string, transactionSignature: string, bfchainCore: BFChainCore) {
        const transactionSignatureBuffer = parseHexToArrayBuffer(transactionSignature);
        const signature = bfchainCore.transactionHelper
            .getCiphertextSignature({
                secret: ciphertext,
                transactionSignatureBuffer,
                senderId,
            })
            .toString("hex");
        const ciphertextSignature: BFChainCore.AccountSignatureJSON = {
            publicKey: bfchainCore.accountBaseHelper.getPublicKeyStringFromSecret(ciphertext),
            signature,
        };
        return ciphertextSignature;
    }

    getEmigrateAssetGenesisSignature(
        genesisAccount: { secret: string; secondSecret?: string },
        emigrateAsset: { sourceChainName: string; sourceChainMagic: string; assetType: string },
        senderId: string,
        bfchainCore: BFChainCore
    ) {
        const genesisKeypair = bfchainCore.accountBaseHelper.createSecretKeypair(genesisAccount.secret);
        const signature = bfchainCore.transactionHelper.emigrateAssetGenesisSignature({
            secretKeyBuffer: genesisKeypair.secretKey,
            chainName: emigrateAsset.sourceChainName,
            magic: emigrateAsset.sourceChainMagic,
            assetType: emigrateAsset.assetType,
            senderId,
        });

        const genesisDelegateSignature: BFChainCore.AccountSignatureJSON = {
            publicKey: genesisKeypair.publicKey.toString("hex"),
            signature: signature.toString("hex"),
        };

        if (genesisAccount.secondSecret) {
            const genesisSecondKeypair = bfchainCore.accountBaseHelper.createSecondSecretKeypair(genesisAccount.secret, genesisAccount.secondSecret);
            const signSignature = bfchainCore.transactionHelper.emigrateAssetGenesisSignature({
                secretKeyBuffer: genesisSecondKeypair.secretKey,
                chainName: emigrateAsset.sourceChainName,
                magic: emigrateAsset.sourceChainMagic,
                assetType: emigrateAsset.assetType,
                senderId,
                genesisSignatureBuffer: signature,
            });
            genesisDelegateSignature.secondPublicKey = genesisSecondKeypair.publicKey.toString("hex");
            genesisDelegateSignature.signSignature = signSignature.toString("hex");
        }
        return genesisDelegateSignature;
    }

    getImmigrateAssetGenesisSignature(genesisAccount: { secret: string; secondSecret?: string }, transactionSignature: string, bfchainCore: BFChainCore) {
        const genesisKeypair = bfchainCore.accountBaseHelper.createSecretKeypair(genesisAccount.secret);
        const transactionSignatureBuffer = parseHexToArrayBuffer(transactionSignature);
        const signature = bfchainCore.transactionHelper.immigrateAssetGenesisSignature({
            secretKeyBuffer: genesisKeypair.secretKey,
            transactionSignatureBuffer,
        });
        const genesisDelegateSignature: BFChainCore.AccountSignatureJSON = {
            publicKey: genesisKeypair.publicKey.toString("hex"),
            signature: signature.toString("hex"),
        };
        if (genesisAccount.secondSecret) {
            const genesisSecondKeypair = bfchainCore.accountBaseHelper.createSecondSecretKeypair(genesisAccount.secret, genesisAccount.secondSecret);
            const signSignature = bfchainCore.transactionHelper.immigrateAssetGenesisSignature({
                secretKeyBuffer: genesisSecondKeypair.secretKey,
                transactionSignatureBuffer,
                genesisSignatureBuffer: signature,
            });
            genesisDelegateSignature.secondPublicKey = genesisSecondKeypair.publicKey.toString("hex");
            genesisDelegateSignature.signSignature = signSignature.toString("hex");
        }
        return genesisDelegateSignature;
    }
}
