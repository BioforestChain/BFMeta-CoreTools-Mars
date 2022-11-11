import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  EmigrateAssetTransaction,
  EmigrateAssetTransactionFactory,
  BFChainCore,
  CoreExceptionGenerator,
  ERROR_LIST,
} from "@bfchain/core";
const { ArgumentIllegalException } = CoreExceptionGenerator(
  "CONTROLLER",
  "EmigrateAssetTransactionFactory",
);

class MyEmigrateAsset extends TransactionBase<EmigrateAssetTransaction> {
  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: BFChainCore.EmigrateAssetAssetJSON,
    bfchainCore: BFChainCore,
  ) {
    let migrateCertificate: BFChainCore.CrossChain.MigrateCertificateJSON;
    try {
      migrateCertificate = JSON.parse(asset.emigrateAsset.migrateCertificate);
    } catch (e) {
      throw new ArgumentIllegalException(ERROR_LIST.PROP_IS_INVALID, {
        prop: "migrateCertificate",
        target: "emigrateAsset",
      });
    }

    const converter =
      bfchainCore.migrateCertificateHelper.getMigrateCertificateConverter(migrateCertificate);

    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,

      subEnvParams: argv.subEnvParams || {},
      type: bfchainCore.transactionHelper.EMIGRATE_ASSET,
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

    return await bfchainCore.transaction.createTransactionWithoutSignature<EmigrateAssetTransaction>(
      EmigrateAssetTransactionFactory,
      txbody,
      asset,
    );
  }

  async generateEmigrateAsset(
    argv: BFChainCoreTools.MyTransactionArgv,
    emigrateAsset: BFChainCore.EmigrateAssetJSON,
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
    bfchainCore: BFChainCore,
  ) {
    let migrateCertificate: BFChainCore.CrossChain.MigrateCertificateJSON;
    try {
      migrateCertificate = JSON.parse(emigrateAsset.migrateCertificate);
    } catch (e) {
      throw new ArgumentIllegalException(ERROR_LIST.PROP_IS_INVALID, {
        prop: "migrateCertificate",
        target: "emigrateAsset",
      });
    }
    const converter =
      bfchainCore.migrateCertificateHelper.getMigrateCertificateConverter(migrateCertificate);

    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecretInfo);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,

      subEnvParams: argv.subEnvParams || {},
      type: bfchainCore.transactionHelper.EMIGRATE_ASSET,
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

    let trs = await bfchainCore.transaction.createTransaction<EmigrateAssetTransaction>(
      EmigrateAssetTransactionFactory,
      txbody,
      {
        emigrateAsset,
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

export const myEmigrateAsset = new MyEmigrateAsset();
