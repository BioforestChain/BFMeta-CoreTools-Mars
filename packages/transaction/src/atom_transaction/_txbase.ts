import type { BFChainCore } from "@bfchain/core";
import { parseHexToArrayBuffer } from "@bfchain/util";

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

  private getSecondKeypairFromSecretAndSecondSecret(
    bfchainCore: BFChainCore,
    secret: string,
    secondSecret: string,
    useOld = false,
  ) {
    return useOld
      ? bfchainCore.accountBaseHelper.createSecondSecretKeypair(secret, secondSecret)
      : bfchainCore.accountBaseHelper.createSecondSecretKeypairV2(secret, secondSecret);
  }

  async getAccountBySecretAndSecondSecret(
    bfchainCore: BFChainCore,
    secret: string,
    secondSecretInfo?: BFChainCoreTools.SecondSecretInfo,
  ) {
    const keypair = await this.getKeypairFromSecret(bfchainCore, secret);
    const secondKeypair = secondSecretInfo
      ? await this.getSecondKeypairFromSecretAndSecondSecret(
          bfchainCore,
          secret,
          secondSecretInfo.secondSecret,
          secondSecretInfo.useOld,
        )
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
    remark?: { [key: string]: string };
    dappid: string;
    lns: string;
    fromMagic: string;
    toMagic: string;
    storage?: BFChainCore.TransactionStorageJSON;

    fee: string;
    sourceIP: string;
    applyBlockHeight: number;
    effectiveBlockHeight: number;
  }) {
    const txBody: BFChainCore.TxBodyJSON = {
      version: argv.version,

      subEnvParams: argv.subEnvParams || {},
      type: argv.type, // 交易类型
      senderId: argv.senderId, // 发起者地址
      senderPublicKey: argv.senderPublicKey, // 发起者公钥
      senderSecondPublicKey: argv.senderSecondPublicKey, // 发起者二次公钥
      maxFee: argv.maxFee,
      recipientId: argv.recipientId || undefined,
      rangeType: argv.rangeType,
      range: argv.range, // 接收账户地址
      remark: argv.remark || {}, // 交易备注，任意信息
      dappid: argv.dappid || undefined, // 交易所属的 dappid
      lns: argv.lns || undefined,
      fromMagic: argv.fromMagic, // 交易来源链的 magic
      toMagic: argv.toMagic, // 交易去往链的 magic
      storage: argv.storage,

      fee: argv.fee, // 交易手续费
      timestamp: argv.timestamp, // 生成交易时间戳
      applyBlockHeight: argv.applyBlockHeight, // 交易发起高度
      effectiveBlockHeight: argv.effectiveBlockHeight, // 交易有效区块数量
      sourceIP: argv.sourceIP || undefined, // 交易来源 ip
    };
    argv.effectiveBlockHeight && (txBody.effectiveBlockHeight = argv.effectiveBlockHeight);
    return txBody;
  }

  async getCiphertextSignature(
    ciphertext: string,
    senderId: string,
    transactionSubId: string,
    bfchainCore: BFChainCore,
  ) {
    const transactionSubIdBuffer = parseHexToArrayBuffer(transactionSubId);
    const signature = (
      await bfchainCore.transactionHelper.getCiphertextSignature({
        secret: ciphertext,
        transactionSubIdBuffer,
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
    if (signature) {
      transaction.signature = signature;
    }
    if (signSignature) {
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
