import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  IncreaseAssetTransaction,
  IncreaseAssetTransactionFactory,
  BFChainCore,
} from "@bfchain/core";

class MyIncreaseAsset extends TransactionBase<IncreaseAssetTransaction> {
  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: BFChainCore.IncreaseAssetAssetJSON,
    bfchainCore: BFChainCore,
  ) {
    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,
      type: bfchainCore.transactionHelper.INCREASE_ASSET,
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
        key: "assetType",
        value: asset.increaseAsset.assetType,
      },
    });

    return await bfchainCore.transaction.createTransactionWithoutSignature<IncreaseAssetTransaction>(
      IncreaseAssetTransactionFactory,
      txbody,
      asset,
    );
  }

  async generateIncreaseAsset(
    argv: BFChainCoreTools.MyTransactionArgv,
    increaseAsset: BFChainCore.IncreaseAssetJSON,
    bfchainCore: BFChainCore,
  ) {
    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecret);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,
      type: bfchainCore.transactionHelper.INCREASE_ASSET,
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
        key: "assetType",
        value: increaseAsset.assetType,
      },
    });

    let trs = await bfchainCore.transaction.createTransaction<IncreaseAssetTransaction>(
      IncreaseAssetTransactionFactory,
      txbody,
      {
        increaseAsset,
      },
      keypair,
      secondKeypair,
      undefined,
    );

    return trs;
  }
}

export const myIncreaseAsset = new MyIncreaseAsset();
