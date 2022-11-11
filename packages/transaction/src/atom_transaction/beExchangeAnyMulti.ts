import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  BeExchangeAnyMultiTransaction,
  BeExchangeAnyMultiTransactionFactory,
  BFChainCore,
} from "@bfchain/core";

class MyBeExchangeAnyMulti extends TransactionBase<BeExchangeAnyMultiTransaction> {
  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: {
      beExchangeAnyMulti: BFChainCore.BeExchangeAnyMultiJSON;
    },
    bfchainCore: BFChainCore,
  ) {
    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const beExchangeAnyMulti = asset.beExchangeAnyMulti;
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,

      subEnvParams: argv.subEnvParams || {},
      type: bfchainCore.transactionHelper.BE_EXCHANGE_ANY_MULTI,
      senderId: address,
      senderPublicKey: publicKey,
      senderSecondPublicKey: argv.secondPublicKey,
      maxFee: argv.maxFee,
      recipientId: argv.recipientId,
      rangeType: argv.rangeType || RANGE_TYPE.EMPTY,
      range: argv.range || [],
      timestamp: argv.timestamp,
      dappid: argv.dappid || "",
      lns: argv.lns || "",
      fromMagic: argv.fromMagic || bfchainCore.config.magic,
      toMagic: argv.toMagic || bfchainCore.config.magic,

      fee: argv.fee,
      remark: argv.remark,
      sourceIP: argv.sourceIP || "",
      applyBlockHeight: argv.applyBlockHeight,
      effectiveBlockHeight:
        argv.effectiveBlockHeight ||
        argv.applyBlockHeight + bfchainCore.config.maxApplyAndConfirmedBlockHeightDiff,
      storage: {
        key: "transactionSignature",
        value: beExchangeAnyMulti.transactionSignature,
      },
    });

    let result = BigInt(0);
    if (txbody.senderId !== txbody.recipientId) {
      const { toExchangeAssets, beExchangeAsset } = beExchangeAnyMulti;
      if (beExchangeAsset.beExchangeAssetPrealnum) {
        result = BigInt(beExchangeAsset.beExchangeAssetPrealnum);
      } else {
        for (const toExchangeAsset of toExchangeAssets) {
          const { toExchangeAssetPrealnum, assetExchangeWeightRatio } = toExchangeAsset;
          if (assetExchangeWeightRatio) {
            const beExchangeAssetPrealnum = this.__calcBeExchangeAssetPrealnum(
              toExchangeAssetPrealnum,
              assetExchangeWeightRatio,
              bfchainCore,
            );
            if (result < beExchangeAssetPrealnum) {
              result = beExchangeAssetPrealnum;
            }
          }
        }
      }
    }

    return await bfchainCore.transaction.createTransactionWithoutSignature<BeExchangeAnyMultiTransaction>(
      BeExchangeAnyMultiTransactionFactory,
      txbody,
      {
        beExchangeAnyMulti: {
          transactionSignature: beExchangeAnyMulti.transactionSignature,
          ciphertextSignature: beExchangeAnyMulti.ciphertextSignature,
          toExchangeAssets: beExchangeAnyMulti.toExchangeAssets,
          beExchangeAsset: {
            ...beExchangeAnyMulti.beExchangeAsset,
            beExchangeAssetPrealnum: result.toString(),
          },
        },
      },
    );
  }

  private __calcBeExchangeAssetPrealnum(
    toExchangeNumber: string,
    assetExchangeWeightRatio: BFChainCore.AssetExchangeWeightRatioJSON,
    bfchainCore: BFChainCore,
  ) {
    return bfchainCore.transactionHelper.jsbiHelper.multiplyRoundFraction(toExchangeNumber, {
      numerator: assetExchangeWeightRatio.beExchangeAssetWeight,
      denominator: assetExchangeWeightRatio.toExchangeAssetWeight,
    });
  }

  async generateBeExchangeAnyMulti(
    argv: BFChainCoreTools.MyTransactionArgv,
    beExchangeAnyMulti: BFChainCore.BeExchangeAnyMultiJSON,
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
    bfchainCore: BFChainCore,
    ciphertext?: string,
  ) {
    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecretInfo);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,

      subEnvParams: argv.subEnvParams || {},
      type: bfchainCore.transactionHelper.BE_EXCHANGE_ANY_MULTI,
      senderId: address,
      senderPublicKey: publicKey,
      senderSecondPublicKey: secondPublicKey,
      maxFee: argv.maxFee,
      recipientId: argv.recipientId,
      rangeType: argv.rangeType || RANGE_TYPE.EMPTY,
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
        value: beExchangeAnyMulti.transactionSignature,
      },
    });
    const { toExchangeAssets, beExchangeAsset } = beExchangeAnyMulti;
    let result = BigInt(0);
    if (txbody.senderId !== txbody.recipientId) {
      if (beExchangeAsset.beExchangeAssetPrealnum) {
        result = BigInt(beExchangeAsset.beExchangeAssetPrealnum);
      } else {
        for (const toExchangeAsset of toExchangeAssets) {
          const { toExchangeAssetPrealnum, assetExchangeWeightRatio } = toExchangeAsset;
          if (assetExchangeWeightRatio) {
            const beExchangeAssetPrealnum = this.__calcBeExchangeAssetPrealnum(
              toExchangeAssetPrealnum,
              assetExchangeWeightRatio,
              bfchainCore,
            );
            if (result < beExchangeAssetPrealnum) {
              result = beExchangeAssetPrealnum;
            }
          }
        }
      }
    }
    let ciphertextSignature!: BFChainCore.AccountSignatureJSON;
    if (ciphertext) {
      ciphertextSignature = await this.getCiphertextSignature(
        ciphertext,
        address,
        beExchangeAnyMulti.transactionSignature,
        bfchainCore,
      );
    }

    let trs = await bfchainCore.transaction.createTransaction<BeExchangeAnyMultiTransaction>(
      BeExchangeAnyMultiTransactionFactory,
      txbody,
      {
        beExchangeAnyMulti: {
          transactionSignature: beExchangeAnyMulti.transactionSignature,
          ciphertextSignature,
          toExchangeAssets: beExchangeAnyMulti.toExchangeAssets,
          beExchangeAsset: {
            ...beExchangeAnyMulti.beExchangeAsset,
            beExchangeAssetPrealnum: result.toString(),
          },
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

export const myBeExchangeAnyMulti = new MyBeExchangeAnyMulti();
