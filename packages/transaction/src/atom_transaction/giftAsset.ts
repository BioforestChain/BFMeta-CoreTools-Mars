import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  GiftAssetTransaction,
  GiftAssetTransactionFactory,
  BFChainCore,
} from "@bfchain/core";

class MyGiftAsset extends TransactionBase<GiftAssetTransaction> {
  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: BFChainCore.GiftAssetAssetJSON,
    bfchainCore: BFChainCore,
    otherOptions: Required<Omit<BFChainCoreTools.MyTransactionOtherOptions, "ciphertext">>,
  ) {
    if (!(otherOptions && otherOptions.ciphertexts)) {
      throw new Error(`otherOptions.ciphertexts is required`);
    }
    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const txbody = this.getTransactionBody({
      version: argv.version || 1,
      type: bfchainCore.transactionHelper.GIFT_ASSET,
      senderId: address,
      senderPublicKey: publicKey,
      senderSecondPublicKey: argv.secondPublicKey,
      recipientId: argv.recipientId,
      rangeType: argv.rangeType ? Number(argv.rangeType) : RANGE_TYPE.EMPTY,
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
        key: "assetType",
        value: asset.giftAsset.assetType,
      },
    });
    asset.giftAsset.cipherPublicKeys = asset.giftAsset.cipherPublicKeys || [];
    const { ciphertexts } = otherOptions;
    for (const ciphertext of ciphertexts) {
      asset.giftAsset.cipherPublicKeys.push(
        await bfchainCore.accountBaseHelper.getPublicKeyStringFromSecret(ciphertext),
      );
    }

    return await bfchainCore.transaction.createTransactionWithoutSignature<GiftAssetTransaction>(
      GiftAssetTransactionFactory,
      txbody,
      asset,
    );
  }

  async generateGiftAsset(
    argv: BFChainCoreTools.MyTransactionArgv,
    giftAsset: BFChainCore.GiftAssetJSON,
    ciphertexts: string[] = [],
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
    bfchainCore: BFChainCore,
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
      type: bfchainCore.transactionHelper.GIFT_ASSET,
      senderId: address,
      senderPublicKey: publicKey,
      senderSecondPublicKey: secondPublicKey,
      recipientId: argv.recipientId,
      rangeType: argv.rangeType ? Number(argv.rangeType) : RANGE_TYPE.EMPTY,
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
        key: "assetType",
        value: giftAsset.assetType,
      },
    });
    giftAsset.cipherPublicKeys = giftAsset.cipherPublicKeys || [];
    for (const ciphertext of ciphertexts) {
      giftAsset.cipherPublicKeys.push(
        await bfchainCore.accountBaseHelper.getPublicKeyStringFromSecret(ciphertext),
      );
    }

    let trs = await bfchainCore.transaction.createTransaction<GiftAssetTransaction>(
      GiftAssetTransactionFactory,
      txbody,
      {
        giftAsset,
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

export const myGiftAsset = new MyGiftAsset();
