import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  GrabAssetTransaction,
  GrabAssetTransactionFactory,
  BFChainCore,
  GIFT_DISTRIBUTION_RULE,
} from "@bfchain/core";
import { parseHexToArrayBuffer } from "@bfchain/util";

class MyGrabAsset extends TransactionBase<GrabAssetTransaction> {
  private async __calcGrabAssetNumber(
    argv: {
      blockSignature: string;
      transactionSignature: string;
      gifterId: string;
      graberId: string;
      totalAmount: string;
      totalGrabableTimes: number;
      giftRule: BFChainCore.GIFT_DISTRIBUTION_RULE;
    },
    bfchainCore: BFChainCore,
  ) {
    const {
      blockSignature,
      transactionSignature,
      gifterId,
      graberId,
      totalAmount,
      totalGrabableTimes,
      giftRule,
    } = argv;
    let amount = BigInt(0);
    switch (giftRule) {
      case GIFT_DISTRIBUTION_RULE.AVERAGE:
        amount = bfchainCore.transactionHelper.calcGrabAverageGiftAssetNumber(
          totalAmount,
          totalGrabableTimes,
        );
        break;
      case GIFT_DISTRIBUTION_RULE.RANDOM:
        amount = await bfchainCore.transactionHelper.calcGrabRandomGiftAssetNumber(
          graberId,
          parseHexToArrayBuffer(blockSignature),
          parseHexToArrayBuffer(transactionSignature),
          gifterId,
          totalAmount,
          totalGrabableTimes,
        );
        break;
      case GIFT_DISTRIBUTION_RULE.RECIPIENT_RANDOM:
        amount = await bfchainCore.transactionHelper.calcGrabRandomGiftAssetNumber(
          graberId,
          parseHexToArrayBuffer(blockSignature),
          parseHexToArrayBuffer(transactionSignature),
          gifterId,
          totalAmount,
          totalGrabableTimes,
        );
    }
    return amount.toString();
  }

  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: BFChainCore.GrabAssetAssetJSON,
    bfchainCore: BFChainCore,
  ) {
    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,

      subEnvParams: argv.subEnvParams || {},
      type: bfchainCore.transactionHelper.GRAB_ASSET,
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
        key: "transactionSignature",
        value: asset.grabAsset.transactionSignature,
      },
    });

    const grabAsset = asset.grabAsset;
    const giftAsset = grabAsset.giftAsset;
    grabAsset.amount = await this.__calcGrabAssetNumber(
      {
        blockSignature: grabAsset.blockSignature,
        transactionSignature: grabAsset.transactionSignature,
        gifterId: argv.recipientId as string,
        graberId: address,
        totalAmount: giftAsset.amount,
        totalGrabableTimes: giftAsset.totalGrabableTimes,
        giftRule: giftAsset.giftDistributionRule,
      },
      bfchainCore,
    );

    return await bfchainCore.transaction.createTransactionWithoutSignature<GrabAssetTransaction>(
      GrabAssetTransactionFactory,
      txbody,
      asset,
    );
  }

  async generateGrabAsset(
    argv: BFChainCoreTools.MyTransactionArgv,
    grabAsset: BFChainCore.GrabAssetJSON,
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
    bfchainCore: BFChainCore,
    ciphertext?: string,
  ) {
    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecretInfo);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,

      subEnvParams: argv.subEnvParams || {},
      type: bfchainCore.transactionHelper.GRAB_ASSET,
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
        key: "transactionSignature",
        value: grabAsset.transactionSignature,
      },
    });
    const giftAsset = grabAsset.giftAsset;
    grabAsset.amount = await this.__calcGrabAssetNumber(
      {
        blockSignature: grabAsset.blockSignature,
        transactionSignature: grabAsset.transactionSignature,
        gifterId: argv.recipientId as string,
        graberId: address,
        totalAmount: giftAsset.amount,
        totalGrabableTimes: giftAsset.totalGrabableTimes,
        giftRule: giftAsset.giftDistributionRule,
      },
      bfchainCore,
    );
    if (giftAsset.cipherPublicKeys.length > 0) {
      if (!ciphertext) {
        throw new Error(`ciphertext is required`);
      }
      grabAsset.ciphertextSignature = await this.getCiphertextSignature(
        ciphertext,
        address,
        grabAsset.transactionSignature,
        bfchainCore,
      );
    }

    let trs = await bfchainCore.transaction.createTransaction<GrabAssetTransaction>(
      GrabAssetTransactionFactory,
      txbody,
      {
        grabAsset,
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

export const myGrabAsset = new MyGrabAsset();
