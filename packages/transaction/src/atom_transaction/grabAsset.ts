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
    asset: {
      grabAsset: Omit<BFChainCore.GrabAssetJSON, "amount"> & {
        amount?: string;
      };
    },
    bfchainCore: BFChainCore,
  ) {
    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,
      type: bfchainCore.transactionHelper.GRAB_ASSET,
      senderId: address,
      senderPublicKey: publicKey,
      senderSecondPublicKey: argv.secondPublicKey,
      recipientId: argv.recipientId,
      rangeType: argv.rangeType ? Number(argv.rangeType) : RANGE_TYPE.EMPTY,
      range: argv.range || [],
      timestamp: argv.timestamp,
      fee: argv.fee,
      remark: argv.remark,
      dappid: argv.dappid || "",
      lns: argv.lns || "",
      sourceIP: argv.sourceIP || "",
      fromMagic: argv.fromMagic || bfchainCore.config.magic,
      toMagic: argv.toMagic || bfchainCore.config.magic,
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
    let amount = "0";
    if (grabAsset.amount) {
      amount = grabAsset.amount;
    } else {
      amount = await this.__calcGrabAssetNumber(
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
    }

    return await bfchainCore.transaction.createTransactionWithoutSignature<GrabAssetTransaction>(
      GrabAssetTransactionFactory,
      txbody,
      {
        grabAsset: {
          ...grabAsset,
          amount,
        },
      },
    );
  }

  async generateGrabAsset(
    argv: BFChainCoreTools.MyTransactionArgv,
    grabAsset: Omit<BFChainCore.GrabAssetJSON, "amount"> & {
      amount?: string;
    },
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
    bfchainCore: BFChainCore,
    ciphertext?: string,
  ) {
    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecret);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,
      type: bfchainCore.transactionHelper.GRAB_ASSET,
      senderId: address,
      senderPublicKey: publicKey,
      senderSecondPublicKey: secondPublicKey,
      recipientId: argv.recipientId,
      rangeType: argv.rangeType ? Number(argv.rangeType) : RANGE_TYPE.EMPTY,
      range: argv.range || [],
      timestamp: argv.timestamp,
      fee: argv.fee,
      remark: argv.remark,
      dappid: argv.dappid || "",
      lns: argv.lns || "",
      sourceIP: argv.sourceIP || "",
      fromMagic: argv.fromMagic || bfchainCore.config.magic,
      toMagic: argv.toMagic || bfchainCore.config.magic,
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
    let amount = "0";
    if (grabAsset.amount) {
      amount = grabAsset.amount;
    } else {
      amount = await this.__calcGrabAssetNumber(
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
    }
    if (ciphertext !== undefined) {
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
        grabAsset: {
          ...grabAsset,
          amount,
        },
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
