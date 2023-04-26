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
      grabAny: Omit<BFChainCore.GrabAnyJSON, "amount"> & {
        amount?: string;
      };
    },
    bfchainCore: BFChainCore,
  ) {
    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,
      type: bfchainCore.transactionHelper.GRAB_ANY,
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
        value: asset.grabAny.transactionSignature,
      },
    });

    const grabAny = asset.grabAny;
    const giftAny = grabAny.giftAny;
    let amount = "0";
    if (grabAny.amount) {
      amount = grabAny.amount;
    } else {
      if (giftAny.parentAssetType === PARENT_ASSET_TYPE.ASSETS) {
        grabAny.amount = await this.__calcGrabAssetNumber(
          {
            blockSignature: grabAny.blockSignature,
            transactionSignature: grabAny.transactionSignature,
            gifterId: argv.recipientId as string,
            graberId: address,
            totalAmount: giftAny.amount,
            totalGrabableTimes: giftAny.totalGrabableTimes,
            giftRule: giftAny.giftDistributionRule as GIFT_DISTRIBUTION_RULE,
          },
          bfchainCore,
        );
      } else {
        amount = "1";
      }
    }

    return await bfchainCore.transaction.createTransactionWithoutSignature<GrabAnyTransaction>(
      GrabAnyTransactionFactory,
      txbody,
      {
        grabAny: {
          ...grabAny,
          amount,
        },
      },
    );
  }

  async generateGrabAny(
    argv: BFChainCoreTools.MyTransactionArgv,
    grabAny: Omit<BFChainCore.GrabAnyJSON, "amount"> & {
      amount?: string;
    },
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
    bfchainCore: BFChainCore,
    ciphertext?: string,
  ) {
    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecretInfo);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,
      type: bfchainCore.transactionHelper.GRAB_ANY,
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
        value: grabAny.transactionSignature,
      },
    });
    const giftAny = grabAny.giftAny;
    let amount = "0";
    if (grabAny.amount) {
      amount = grabAny.amount;
    } else {
      if (giftAny.parentAssetType === PARENT_ASSET_TYPE.ASSETS) {
        grabAny.amount = await this.__calcGrabAssetNumber(
          {
            blockSignature: grabAny.blockSignature,
            transactionSignature: grabAny.transactionSignature,
            gifterId: argv.recipientId as string,
            graberId: address,
            totalAmount: giftAny.amount,
            totalGrabableTimes: giftAny.totalGrabableTimes,
            giftRule: giftAny.giftDistributionRule as GIFT_DISTRIBUTION_RULE,
          },
          bfchainCore,
        );
      } else {
        amount = "1";
      }
    }

    if (giftAny.cipherPublicKeys.length > 0) {
      if (!ciphertext) {
        throw new Error(`ciphertext is required`);
      }
      grabAny.ciphertextSignature = await this.getCiphertextSignature(
        ciphertext,
        address,
        grabAny.transactionSignature,
        bfchainCore,
      );
    }

    let trs = await bfchainCore.transaction.createTransaction<GrabAnyTransaction>(
      GrabAnyTransactionFactory,
      txbody,
      {
        grabAny: {
          ...grabAny,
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

export const myGrabAny = new MyGrabAny();
