import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  BeExchangeAssetTransaction,
  BeExchangeAssetTransactionFactory,
  BFChainCore,
} from "@bfchain/core";

class MyBeExchangeAsset extends TransactionBase<BeExchangeAssetTransaction> {
  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: {
      beExchangeAsset: Omit<BFChainCore.BeExchangeAssetJSON, "beExchangeNumber"> & {
        beExchangeNumber?: string;
      };
    },
    bfchainCore: BFChainCore,
  ) {
    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const beExchangeAsset = asset.beExchangeAsset;
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,
      type: bfchainCore.transactionHelper.BE_EXCHANGE_ASSET,
      senderId: address,
      senderPublicKey: publicKey,
      senderSecondPublicKey: argv.secondPublicKey,
      recipientId: argv.recipientId,
      rangeType: argv.rangeType || RANGE_TYPE.EMPTY,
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
        value: beExchangeAsset.transactionSignature,
      },
    });

    let beExchangeNumber = "0";
    if (txbody.senderId !== txbody.recipientId) {
      if (beExchangeAsset.beExchangeNumber) {
        beExchangeNumber = beExchangeAsset.beExchangeNumber;
      } else {
        beExchangeNumber = this.__calcBeExchangeNumber(
          beExchangeAsset.toExchangeNumber,
          beExchangeAsset.exchangeAsset.exchangeRate,
          bfchainCore,
        );
      }
    }

    return await bfchainCore.transaction.createTransactionWithoutSignature<BeExchangeAssetTransaction>(
      BeExchangeAssetTransactionFactory,
      txbody,
      {
        beExchangeAsset: {
          ...beExchangeAsset,
          beExchangeNumber,
        },
      },
    );
  }

  private __calcBeExchangeNumber(
    toExchangeNumber: string,
    exchangeRate: { prevWeight: string; nextWeight: string },
    bfchainCore: BFChainCore,
  ) {
    return bfchainCore.transactionHelper.jsbiHelper
      .multiplyRoundFraction(toExchangeNumber, {
        numerator: exchangeRate.nextWeight,
        denominator: exchangeRate.prevWeight,
      })
      .toString();
  }

  async generateBeExchangeAsset(
    argv: BFChainCoreTools.MyTransactionArgv,
    beExchangeAsset: Omit<BFChainCore.BeExchangeAssetJSON, "beExchangeNumber"> & {
      beExchangeNumber?: string;
    },
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
    bfchainCore: BFChainCore,
    ciphertext?: string,
  ) {
    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecretInfo);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,
      type: bfchainCore.transactionHelper.BE_EXCHANGE_ASSET,
      senderId: address,
      senderPublicKey: publicKey,
      senderSecondPublicKey: secondPublicKey,
      recipientId: argv.recipientId,
      rangeType: argv.rangeType || RANGE_TYPE.EMPTY,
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
        value: beExchangeAsset.transactionSignature,
      },
    });

    let beExchangeNumber = "0";
    if (txbody.senderId !== txbody.recipientId) {
      if (beExchangeAsset.beExchangeNumber) {
        beExchangeNumber = beExchangeAsset.beExchangeNumber;
      } else {
        beExchangeNumber = this.__calcBeExchangeNumber(
          beExchangeAsset.toExchangeNumber,
          beExchangeAsset.exchangeAsset.exchangeRate,
          bfchainCore,
        );
      }
    }
    if (beExchangeAsset.exchangeAsset.cipherPublicKeys.length > 0) {
      if (!ciphertext) {
        throw new Error(`ciphertext is required`);
      }
      beExchangeAsset.ciphertextSignature = await this.getCiphertextSignature(
        ciphertext,
        address,
        beExchangeAsset.transactionSignature,
        bfchainCore,
      );
    }

    let trs = await bfchainCore.transaction.createTransaction<BeExchangeAssetTransaction>(
      BeExchangeAssetTransactionFactory,
      txbody,
      {
        beExchangeAsset: {
          ...beExchangeAsset,
          beExchangeNumber,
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

export const myBeExchangeAsset = new MyBeExchangeAsset();
