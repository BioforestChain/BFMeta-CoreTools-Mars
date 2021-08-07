import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  ImmigrateAssetTransaction,
  ImmigrateAssetTransactionFactory,
  BFChainCore,
} from "@bfchain/core";

class MyImmigrateAsset extends TransactionBase<ImmigrateAssetTransaction> {
  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: BFChainCore.ImmigrateAssetAssetJSON,
    bfchainCore: BFChainCore,
  ) {
    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const txbody = this.getTransactionBody({
      version: argv.version || 1,
      type: bfchainCore.transactionHelper.IMMIGRATE_ASSET,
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
        value: bfchainCore.migrateCertificateHelper.getAssetTypeFromAssetTypeId(
          asset.immigrateAsset.migrateCertificate.assetTypeId,
        ),
      },
    });

    return await bfchainCore.transaction.createTransactionWithoutSignature<ImmigrateAssetTransaction>(
      ImmigrateAssetTransactionFactory,
      txbody,
      asset,
    );
  }

  async generateImmigrateAsset(
    argv: BFChainCoreTools.MyTransactionArgv,
    immigrateAsset: BFChainCore.ImmigrateAssetJSON,
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
    bfchainCore: BFChainCore,
  ) {
    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecretInfo);
    const txbody = this.getTransactionBody({
      version: argv.version || 1,
      type: bfchainCore.transactionHelper.IMMIGRATE_ASSET,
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
        value: bfchainCore.migrateCertificateHelper.getAssetTypeFromAssetTypeId(
          immigrateAsset.migrateCertificate.assetTypeId,
        ),
      },
    });

    let trs = await bfchainCore.transaction.createTransaction<ImmigrateAssetTransaction>(
      ImmigrateAssetTransactionFactory,
      txbody,
      {
        immigrateAsset,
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

export const myImmigrateAsset = new MyImmigrateAsset();
