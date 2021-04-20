import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  GrabAssetTransaction,
  GrabAssetTransactionFactory,
  BFChainCore,
} from "@bfchain/core";

class MyGrabAsset extends TransactionBase<GrabAssetTransaction> {
  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: BFChainCore.GrabAssetAssetJSON,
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
      type: bfchainCore.transactionHelper.GRAB_ASSET,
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
        value: asset.grabAsset.transactionSignature,
      },
    });
    const { ciphertext } = otherOptions;
    if (asset.grabAsset.giftAsset.cipherPublicKeys.length > 0) {
      if (!ciphertext) {
        throw new Error(`ciphertext is required`);
      }
      asset.grabAsset.ciphertextSignature = await this.getCiphertextSignature(
        ciphertext,
        address,
        asset.grabAsset.transactionSignature,
        bfchainCore,
      );
    }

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
    const {
      address,
      publicKey,
      secondPublicKey,
      keypair,
      secondKeypair,
    } = await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecret);
    const txbody = this.getTransactionBody({
      version: argv.version || 1,
      type: bfchainCore.transactionHelper.GRAB_ASSET,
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
        value: grabAsset.transactionSignature,
      },
    });
    if (grabAsset.giftAsset.cipherPublicKeys.length > 0) {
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
