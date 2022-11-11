import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  GiftAnyTransaction,
  GiftAnyTransactionFactory,
  BFChainCore,
} from "@bfchain/core";

class MyGiftAny extends TransactionBase<GiftAnyTransaction> {
  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: BFChainCore.GiftAnyAssetJSON,
    bfchainCore: BFChainCore,
  ) {
    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,

      subEnvParams: argv.subEnvParams || {},
      type: bfchainCore.transactionHelper.GIFT_ANY,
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
      storage: {
        key: "assetType",
        value: asset.giftAny.assetType,
      },
    });

    return await bfchainCore.transaction.createTransactionWithoutSignature<GiftAnyTransaction>(
      GiftAnyTransactionFactory,
      txbody,
      asset,
    );
  }

  async generateGiftAny(
    argv: BFChainCoreTools.MyTransactionArgv,
    giftAny: BFChainCore.GiftAnyJSON,
    ciphertexts: string[] = [],
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
    bfchainCore: BFChainCore,
  ) {
    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecretInfo);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,

      subEnvParams: argv.subEnvParams || {},
      type: bfchainCore.transactionHelper.GIFT_ANY,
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
      storage: {
        key: "assetType",
        value: giftAny.assetType,
      },
    });
    giftAny.cipherPublicKeys = giftAny.cipherPublicKeys || [];
    for (const ciphertext of ciphertexts) {
      giftAny.cipherPublicKeys.push(
        await bfchainCore.accountBaseHelper.getPublicKeyStringFromSecret(ciphertext),
      );
    }

    let trs = await bfchainCore.transaction.createTransaction<GiftAnyTransaction>(
      GiftAnyTransactionFactory,
      txbody,
      {
        giftAny,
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

export const myGiftAny = new MyGiftAny();
