import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  GrabAnyTransaction,
  GrabAnyTransactionFactory,
  BFChainCore,
  GIFT_DISTRIBUTION_RULE,
  PARENT_ASSET_TYPE,
} from "@bfchain/core";
import { parseHexToArrayBuffer } from "@bfchain/util";

class MyGrabAny extends TransactionBase<GrabAnyTransaction> {
  private async __calcGrabAssetNumber(
    argv: {
      blockId: string;
      transactionSubId: string;
      gifterId: string;
      graberId: string;
      totalAmount: string;
      totalGrabableTimes: number;
      giftRule: BFChainCore.GIFT_DISTRIBUTION_RULE;
    },
    bfchainCore: BFChainCore,
  ) {
    const {
      blockId,
      transactionSubId,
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
          parseHexToArrayBuffer(blockId),
          parseHexToArrayBuffer(transactionSubId),
          gifterId,
          totalAmount,
          totalGrabableTimes,
        );
        break;
      case GIFT_DISTRIBUTION_RULE.RECIPIENT_RANDOM:
        amount = await bfchainCore.transactionHelper.calcGrabRandomGiftAssetNumber(
          graberId,
          parseHexToArrayBuffer(blockId),
          parseHexToArrayBuffer(transactionSubId),
          gifterId,
          totalAmount,
          totalGrabableTimes,
        );
    }
    return amount.toString();
  }

  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: BFChainCore.GrabAnyAssetJSON,
    bfchainCore: BFChainCore,
  ) {
    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,

      subEnvParams: argv.subEnvParams || {},
      type: bfchainCore.transactionHelper.GRAB_ANY,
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
        key: "transactionSubId",
        value: asset.grabAny.transactionSubId,
      },
    });

    const grabAny = asset.grabAny;
    const giftAny = grabAny.giftAny;
    if (giftAny.parentAssetType === PARENT_ASSET_TYPE.ASSETS) {
      grabAny.amount = await this.__calcGrabAssetNumber(
        {
          blockId: grabAny.blockId,
          transactionSubId: grabAny.transactionSubId,
          gifterId: argv.recipientId as string,
          graberId: address,
          totalAmount: giftAny.amount,
          totalGrabableTimes: giftAny.totalGrabableTimes,
          giftRule: giftAny.giftDistributionRule as GIFT_DISTRIBUTION_RULE,
        },
        bfchainCore,
      );
    } else if (grabAny.amount === "0") {
      grabAny.amount = "1";
    }

    return await bfchainCore.transaction.createTransactionWithoutSignature<GrabAnyTransaction>(
      GrabAnyTransactionFactory,
      txbody,
      asset,
    );
  }

  async generateGrabAny(
    argv: BFChainCoreTools.MyTransactionArgv,
    grabAny: BFChainCore.GrabAnyJSON,
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
    bfchainCore: BFChainCore,
    ciphertext?: string,
  ) {
    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecretInfo);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,

      subEnvParams: argv.subEnvParams || {},
      type: bfchainCore.transactionHelper.GRAB_ANY,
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
        key: "transactionSubId",
        value: grabAny.transactionSubId,
      },
    });
    const giftAny = grabAny.giftAny;
    if (giftAny.parentAssetType === PARENT_ASSET_TYPE.ASSETS) {
      grabAny.amount = await this.__calcGrabAssetNumber(
        {
          blockId: grabAny.blockId,
          transactionSubId: grabAny.transactionSubId,
          gifterId: argv.recipientId as string,
          graberId: address,
          totalAmount: giftAny.amount,
          totalGrabableTimes: giftAny.totalGrabableTimes,
          giftRule: giftAny.giftDistributionRule as GIFT_DISTRIBUTION_RULE,
        },
        bfchainCore,
      );
    } else if (grabAny.amount === "0") {
      grabAny.amount = "1";
    }

    if (giftAny.cipherPublicKeys.length > 0) {
      if (!ciphertext) {
        throw new Error(`ciphertext is required`);
      }
      grabAny.ciphertextSignature = await this.getCiphertextSignature(
        ciphertext,
        address,
        grabAny.transactionSubId,
        bfchainCore,
      );
    }

    let trs = await bfchainCore.transaction.createTransaction<GrabAnyTransaction>(
      GrabAnyTransactionFactory,
      txbody,
      {
        grabAny,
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

export const myGrabAny = new MyGrabAny();
