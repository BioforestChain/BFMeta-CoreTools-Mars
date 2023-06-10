import { BFChainCore, CoreExceptionGenerator, ERROR_LIST } from "@bfchain/core";
import { parseHexToArrayBuffer } from "@bfchain/util";

const { ArgumentIllegalException } = CoreExceptionGenerator("CONTROLLER", "TransactionCreater");

export abstract class TransactionBase<T extends BFChainCore.Transaction> {
  getPowInfo(
    bfchainCore: BFChainCore,
    applyBlockHeight: number,
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
  ) {
    const curRound = bfchainCore.blockHelper.calcRoundByHeight(applyBlockHeight);
    let equity = "0";
    if (curRound - 1 === accountPowInfo.round) {
      equity = accountPowInfo.equity;
    }
    // return applyBlockHeight > bfchainCore.config.tpowOfWorkExemptionBlocks
    //   ? {
    //       accountNumberOfTransactionInBlock: accountPowInfo.txCount,
    //       accountParticipation: equity,
    //     }
    //   : undefined;
    return applyBlockHeight > bfchainCore.config.tpowOfWorkExemptionBlocks
      ? {
          count: accountPowInfo.txCount,
          participation: equity,
        }
      : undefined;
  }

  private getKeypairFromSecret(bfchainCore: BFChainCore, secret: string) {
    return bfchainCore.accountBaseHelper.createSecretKeypair(secret);
  }

  async getAccountBySecretAndSecondSecret(
    bfchainCore: BFChainCore,
    secret: string,
    secondSecret?: string,
  ) {
    const keypair = await this.getKeypairFromSecret(bfchainCore, secret);
    const secondKeypair = secondSecret
      ? await bfchainCore.accountBaseHelper.createSecondSecretKeypair(secret, secondSecret)
      : undefined;
    const publicKey = keypair.publicKey.toString("hex");
    const secondPublicKey = secondKeypair ? secondKeypair.publicKey.toString("hex") : undefined;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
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
    rangeType: BFChainCoreTools.RANGE_TYPE;
    range: string[];
    timestamp: number;
    fee: string;
    remark?: { [key: string]: string };
    dappid: string;
    lns: string;
    sourceIP: string;
    fromMagic: string;
    toMagic: string;
    applyBlockHeight: number;
    effectiveBlockHeight: number;
    storage?: BFChainCore.TransactionStorageJSON;
  }) {
    const txBody: BFChainCore.TxBodyJSON = {
      version: argv.version,
      type: argv.type, // 交易类型
      senderId: argv.senderId, // 发起者地址
      senderPublicKey: argv.senderPublicKey, // 发起者公钥
      senderSecondPublicKey: argv.senderSecondPublicKey, // 发起者二次公钥
      recipientId: argv.recipientId || undefined,
      rangeType: argv.rangeType,
      range: argv.range, // 接收账户地址
      timestamp: argv.timestamp, // 生成交易时间戳
      fee: argv.fee, // 交易手续费
      remark: argv.remark || {}, // 交易备注，任意信息
      dappid: argv.dappid || undefined, // 交易所属的 dappid
      lns: argv.lns || undefined,
      sourceIP: argv.sourceIP || undefined, // 交易来源 ip
      fromMagic: argv.fromMagic, // 交易来源链的 magic
      toMagic: argv.toMagic, // 交易去往链的 magic
      applyBlockHeight: argv.applyBlockHeight, // 交易发起高度
      effectiveBlockHeight: argv.effectiveBlockHeight, // 交易有效区块数量
      storage: argv.storage,
    };
    argv.effectiveBlockHeight && (txBody.effectiveBlockHeight = argv.effectiveBlockHeight);
    return txBody;
  }

  async getCiphertextSignature(
    ciphertext: string,
    senderId: string,
    transactionSignature: string,
    bfchainCore: BFChainCore,
  ) {
    const transactionSignatureBuffer = parseHexToArrayBuffer(transactionSignature);
    const signature = (
      await bfchainCore.transactionHelper.getCiphertextSignature({
        secret: ciphertext,
        transactionSignatureBuffer,
        senderId,
      })
    ).toString("hex");
    const ciphertextSignature: BFChainCore.AccountSignatureJSON = {
      publicKey: await bfchainCore.accountBaseHelper.getPublicKeyStringFromSecret(ciphertext),
      signature,
    };
    return ciphertextSignature;
  }

  abstract getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: BFChainCore.GetTransactionAssetJSON<T>,
    bfchainCore: BFChainCore,
  ): Promise<T>;

  parseBytesToSomeTransaction(
    bytes: Uint8Array,
    bfchainCore: BFChainCore,
    signature?: string,
    signSignature?: string,
  ) {
    const transaction = bfchainCore.transaction.parseBytesToSomeTransaction<T>(bytes);
    const baseHelper = bfchainCore.baseHelper;
    if (signature) {
      if (baseHelper.isValidTransactionSignature(signature) === false) {
        throw new ArgumentIllegalException(ERROR_LIST.PROP_IS_INVALID, {
          prop: `signature ${signature}`,
          target: "transaction",
        });
      }
      transaction.signature = signature;
    }
    if (signSignature) {
      if (baseHelper.isValidTransactionSignature(signSignature) === false) {
        throw new ArgumentIllegalException(ERROR_LIST.PROP_IS_INVALID, {
          prop: `signSignature ${signSignature}`,
          target: "transaction",
        });
      }
      transaction.signSignature = signSignature;
    }
    return transaction;
  }

  async getBytesWithoutSign(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: BFChainCore.GetTransactionAssetJSON<T>,
    bfchainCore: BFChainCore,
  ) {
    const transaction = await this.getTransactionWithoutSignature(argv, asset, bfchainCore);
    return transaction.getBytes(true, true);
  }

  getBytesWithSign(bytes: Uint8Array, signature: string, bfchainCore: BFChainCore) {
    const transaction = this.parseBytesToSomeTransaction(bytes, bfchainCore, signature, undefined);
    return transaction.getBytes(false, true);
  }
}
