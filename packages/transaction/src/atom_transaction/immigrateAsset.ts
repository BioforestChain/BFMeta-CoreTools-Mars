import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  ImmigrateAssetTransaction,
  ImmigrateAssetTransactionFactory,
  BFChainCore,
  CoreExceptionGenerator,
  ERROR_LIST,
} from "@bfchain/core";

const { ArgumentIllegalException } = CoreExceptionGenerator(
  "CONTROLLER",
  "EmigrateAssetTransactionFactory",
);

class MyImmigrateAsset extends TransactionBase<ImmigrateAssetTransaction> {
  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: BFChainCore.ImmigrateAssetAssetJSON,
    bfchainCore: BFChainCore,
  ) {
    let migrateCertificate: BFChainCore.CrossChain.MigrateCertificateJSON;
    try {
      migrateCertificate = JSON.parse(asset.immigrateAsset.migrateCertificate);
    } catch (e) {
      throw new ArgumentIllegalException(ERROR_LIST.PROP_IS_INVALID, {
        prop: "migrateCertificate",
        target: "immigrateAsset",
      });
    }

    const converter =
      bfchainCore.migrateCertificateHelper.getMigrateCertificateConverter(migrateCertificate);

    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,

      subEnvParams: argv.subEnvParams || {},
      type: bfchainCore.transactionHelper.IMMIGRATE_ASSET,
      senderId: address,
      senderPublicKey: publicKey,
      senderSecondPublicKey: argv.secondPublicKey,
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
        key: "assetType",
        value: converter.assetId.decode(migrateCertificate.body.assetId).assetType,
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
    let migrateCertificate: BFChainCore.CrossChain.MigrateCertificateJSON;
    try {
      migrateCertificate = JSON.parse(immigrateAsset.migrateCertificate);
    } catch (e) {
      throw new ArgumentIllegalException(ERROR_LIST.PROP_IS_INVALID, {
        prop: "migrateCertificate",
        target: "immigrateAsset",
      });
    }
    const converter =
      bfchainCore.migrateCertificateHelper.getMigrateCertificateConverter(migrateCertificate);

    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecretInfo);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,

      subEnvParams: argv.subEnvParams || {},
      type: bfchainCore.transactionHelper.IMMIGRATE_ASSET,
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
        key: "assetType",
        value: converter.assetId.decode(migrateCertificate.body.assetId).assetType,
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
