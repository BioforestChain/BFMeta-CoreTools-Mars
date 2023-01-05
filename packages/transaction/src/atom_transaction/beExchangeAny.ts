import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  BeExchangeAnyTransaction,
  BeExchangeAnyTransactionFactory,
  BFChainCore,
} from "@bfchain/core";

class MyBeExchangeAny extends TransactionBase<BeExchangeAnyTransaction> {
  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: {
      beExchangeAny: Omit<BFChainCore.BeExchangeAnyJSON, "beExchangeAssetPrealnum"> & {
        beExchangeAssetPrealnum?: string;
      };
    },
    bfchainCore: BFChainCore,
  ) {
    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const beExchangeAny = asset.beExchangeAny;
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,
      type: bfchainCore.transactionHelper.BE_EXCHANGE_ANY,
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
        value: beExchangeAny.transactionSignature,
      },
    });

    let beExchangeAssetPrealnum = "0";
    if (beExchangeAny.beExchangeAssetPrealnum) {
      beExchangeAssetPrealnum = beExchangeAny.beExchangeAssetPrealnum;
    } else {
      if (txbody.senderId !== txbody.recipientId) {
        const { exchangeAny } = beExchangeAny;
        if (exchangeAny.beExchangeAssetPrealnum) {
          beExchangeAssetPrealnum = exchangeAny.beExchangeAssetPrealnum;
        } else {
          const { assetExchangeWeightRatio } = exchangeAny;
          if (assetExchangeWeightRatio) {
            beExchangeAssetPrealnum = this.__calcBeExchangeAssetPrealnum(
              beExchangeAny.toExchangeAssetPrealnum,
              assetExchangeWeightRatio,
              bfchainCore,
            );
          }
        }
      }
    }

    return await bfchainCore.transaction.createTransactionWithoutSignature<BeExchangeAnyTransaction>(
      BeExchangeAnyTransactionFactory,
      txbody,
      {
        beExchangeAny: {
          ...beExchangeAny,
          beExchangeAssetPrealnum,
        },
      },
    );
  }

  private __calcBeExchangeAssetPrealnum(
    toExchangeNumber: string,
    assetExchangeWeightRatio: BFChainCore.AssetExchangeWeightRatioJSON,
    bfchainCore: BFChainCore,
  ) {
    return bfchainCore.transactionHelper.jsbiHelper
      .multiplyRoundFraction(toExchangeNumber, {
        numerator: assetExchangeWeightRatio.beExchangeAssetWeight,
        denominator: assetExchangeWeightRatio.toExchangeAssetWeight,
      })
      .toString();
  }

  async generateBeExchangeAny(
    argv: BFChainCoreTools.MyTransactionArgv,
    beExchangeAny: Omit<BFChainCore.BeExchangeAnyJSON, "beExchangeAssetPrealnum"> & {
      beExchangeAssetPrealnum?: string;
    },
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
    bfchainCore: BFChainCore,
    ciphertext?: string,
  ) {
    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecretInfo);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,
      type: bfchainCore.transactionHelper.BE_EXCHANGE_ANY,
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
        value: beExchangeAny.transactionSignature,
      },
    });
    const { exchangeAny } = beExchangeAny;
    let beExchangeAssetPrealnum = "0";
    if (beExchangeAny.beExchangeAssetPrealnum) {
      beExchangeAssetPrealnum = beExchangeAny.beExchangeAssetPrealnum;
    } else {
      if (txbody.senderId !== txbody.recipientId) {
        if (exchangeAny.beExchangeAssetPrealnum) {
          beExchangeAssetPrealnum = exchangeAny.beExchangeAssetPrealnum;
        } else {
          const { assetExchangeWeightRatio } = exchangeAny;
          if (assetExchangeWeightRatio) {
            beExchangeAssetPrealnum = this.__calcBeExchangeAssetPrealnum(
              beExchangeAny.toExchangeAssetPrealnum,
              assetExchangeWeightRatio,
              bfchainCore,
            );
          }
        }
      }
    }
    if (exchangeAny.cipherPublicKeys.length > 0) {
      if (!ciphertext) {
        throw new Error(`ciphertext is required`);
      }
      beExchangeAny.ciphertextSignature = await this.getCiphertextSignature(
        ciphertext,
        address,
        beExchangeAny.transactionSignature,
        bfchainCore,
      );
    }

    let trs = await bfchainCore.transaction.createTransaction<BeExchangeAnyTransaction>(
      BeExchangeAnyTransactionFactory,
      txbody,
      {
        beExchangeAny: {
          ...beExchangeAny,
          beExchangeAssetPrealnum,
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

export const myBeExchangeAny = new MyBeExchangeAny();
