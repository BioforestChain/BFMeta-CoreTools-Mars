import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  ToExchangeSpecialAssetTransaction,
  ToExchangeSpecialAssetTransactionFactory,
  BFChainCore,
} from "@bfchain/core";

class MyToExchangeSpecialAsset extends TransactionBase<ToExchangeSpecialAssetTransaction> {
  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: BFChainCore.ToExchangeSpecialAssetAssetJSON,
    bfchainCore: BFChainCore,
  ) {
    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,

      subEnvParams: argv.subEnvParams || {},
      type: bfchainCore.transactionHelper.TO_EXCHANGE_SPECIAL_ASSET,
      senderId: address,
      senderPublicKey: publicKey,
      senderSecondPublicKey: argv.secondPublicKey,
      maxFee: argv.maxFee,
      recipientId: argv.recipientId,
      rangeType: argv.rangeType ? Number(argv.rangeType) : RANGE_TYPE.EMPTY,
      range: argv.range || [],
      remark: argv.remark,
      dappid: argv.dappid || "",
      lns: argv.lns || "",
      fromMagic: argv.fromMagic || bfchainCore.config.magic,
      toMagic: argv.toMagic || bfchainCore.config.magic,

      timestamp: argv.timestamp,
      fee: argv.fee,
      sourceIP: argv.sourceIP || "",
      applyBlockHeight: argv.applyBlockHeight,
      effectiveBlockHeight:
        argv.effectiveBlockHeight ||
        argv.applyBlockHeight + bfchainCore.config.maxApplyAndConfirmedBlockHeightDiff,
    });

    return await bfchainCore.transaction.createTransactionWithoutSignature<ToExchangeSpecialAssetTransaction>(
      ToExchangeSpecialAssetTransactionFactory,
      txbody,
      asset,
    );
  }

  async generateToExchangeSpecialAsset(
    argv: BFChainCoreTools.MyTransactionArgv,
    toExchangeSpecialAsset: BFChainCore.ToExchangeSpecialAssetJSON,
    ciphertexts: string[] = [],
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
    bfchainCore: BFChainCore,
  ) {
    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecretInfo);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,

      subEnvParams: argv.subEnvParams || {},
      type: bfchainCore.transactionHelper.TO_EXCHANGE_SPECIAL_ASSET,
      senderId: address,
      senderPublicKey: publicKey,
      senderSecondPublicKey: secondPublicKey,
      maxFee: argv.maxFee,
      recipientId: argv.recipientId,
      rangeType: argv.rangeType ? Number(argv.rangeType) : RANGE_TYPE.EMPTY,
      range: argv.range || [],
      remark: argv.remark,
      dappid: argv.dappid || "",
      lns: argv.lns || "",
      fromMagic: argv.fromMagic || bfchainCore.config.magic,
      toMagic: argv.toMagic || bfchainCore.config.magic,

      timestamp: argv.timestamp,
      fee: argv.fee,
      sourceIP: argv.sourceIP || "",
      applyBlockHeight: argv.applyBlockHeight,
      effectiveBlockHeight:
        argv.effectiveBlockHeight ||
        argv.applyBlockHeight + bfchainCore.config.maxApplyAndConfirmedBlockHeightDiff,
    });
    toExchangeSpecialAsset.cipherPublicKeys = toExchangeSpecialAsset.cipherPublicKeys || [];
    for (const ciphertext of ciphertexts) {
      toExchangeSpecialAsset.cipherPublicKeys.push(
        await bfchainCore.accountBaseHelper.getPublicKeyStringFromSecret(ciphertext),
      );
    }

    let trs = await bfchainCore.transaction.createTransaction<ToExchangeSpecialAssetTransaction>(
      ToExchangeSpecialAssetTransactionFactory,
      txbody,
      {
        toExchangeSpecialAsset,
      },
      keypair,
      secondKeypair,
      undefined,
      undefined,
    );

    const pow = this.getPowInfo(bfchainCore, argv.applyBlockHeight, accountPowInfo);
    if (pow) {
      trs = await bfchainCore.transaction.transactionPowCalculator(
        trs,
        pow,
        keypair,
        secondKeypair,
      );
    }

    return trs;
  }
}

export const myToExchangeSpecialAsset = new MyToExchangeSpecialAsset();
