import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  BeExchangeSpecialAssetTransaction,
  BeExchangeSpecialAssetTransactionFactory,
  BFChainCore,
} from "@bfchain/core";

class MyBeExchangeSpecialAsset extends TransactionBase<BeExchangeSpecialAssetTransaction> {
  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: BFChainCore.BeExchangeSpecialAssetAssetJSON,
    bfchainCore: BFChainCore,
    otherOptions: Required<Omit<BFChainCoreTools.MyTransactionOtherOptions, "ciphertexts">>,
  ) {
    if (!(otherOptions && otherOptions.ciphertext)) {
      throw new Error(`otherOptions.ciphertext is required`);
    }
    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const txbody = this.getTransactionBody({
      version: argv.version || 1,
      type: bfchainCore.transactionHelper.BE_EXCHANGE_SPECIAL_ASSET,
      senderId: address,
      senderPublicKey: publicKey,
      senderSecondPublicKey: argv.secondPublicKey,
      recipientId: argv.recipientId,
      rangeType: argv.rangeType || RANGE_TYPE.EMPTY,
      range: argv.range || [],
      timestamp: argv.timestamp,
      fee: argv.fee,
      remark: argv.remark || "",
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
        value: asset.beExchangeSpecialAsset.transactionSignature,
      },
    });
    const { ciphertext } = otherOptions;
    if (asset.beExchangeSpecialAsset.exchangeSpecialAsset.cipherPublicKeys.length > 0) {
      if (!ciphertext) {
        throw new Error(`ciphertext is required`);
      }
      asset.beExchangeSpecialAsset.ciphertextSignature = await this.getCiphertextSignature(
        ciphertext,
        address,
        asset.beExchangeSpecialAsset.transactionSignature,
        bfchainCore,
      );
    }

    return await bfchainCore.transaction.createTransactionWithoutSignature<
      BeExchangeSpecialAssetTransaction
    >(BeExchangeSpecialAssetTransactionFactory, txbody, asset);
  }

  async generateBeExchangeSpecialAsset(
    argv: BFChainCoreTools.MyTransactionArgv,
    beExchangeSpecialAsset: BFChainCore.BeExchangeSpecialAssetJSON,
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
    bfchainCore: BFChainCore,
    ciphertext?: string,
  ) {
    const {
      address,
      publicKey,
      secondPublicKey,
      keypair,
      secondKeypair,
    } = await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecret);
    const txbody = this.getTransactionBody({
      version: argv.version || 1,
      type: bfchainCore.transactionHelper.BE_EXCHANGE_SPECIAL_ASSET,
      senderId: address,
      senderPublicKey: publicKey,
      senderSecondPublicKey: secondPublicKey,
      recipientId: argv.recipientId,
      rangeType: argv.rangeType || RANGE_TYPE.EMPTY,
      range: argv.range || [],
      timestamp: argv.timestamp,
      fee: argv.fee,
      remark: argv.remark || "",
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
        value: beExchangeSpecialAsset.transactionSignature,
      },
    });
    if (beExchangeSpecialAsset.exchangeSpecialAsset.cipherPublicKeys.length > 0) {
      if (!ciphertext) {
        throw new Error(`ciphertext is required`);
      }
      beExchangeSpecialAsset.ciphertextSignature = await this.getCiphertextSignature(
        ciphertext,
        address,
        beExchangeSpecialAsset.transactionSignature,
        bfchainCore,
      );
    }

    let trs = await bfchainCore.transaction.createTransaction<BeExchangeSpecialAssetTransaction>(
      BeExchangeSpecialAssetTransactionFactory,
      txbody,
      {
        beExchangeSpecialAsset,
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

export const myBeExchangeSpecialAsset = new MyBeExchangeSpecialAsset();
