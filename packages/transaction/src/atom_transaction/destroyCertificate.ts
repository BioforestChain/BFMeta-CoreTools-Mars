import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  DestroyCertificateTransaction,
  DestroyCertificateTransactionFactory,
  BFChainCore,
} from "@bfchain/core";

class MyDestroyCertificate extends TransactionBase<DestroyCertificateTransaction> {
  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: BFChainCore.DestroyCertificateAssetJSON,
    bfchainCore: BFChainCore,
  ) {
    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,
      type: bfchainCore.transactionHelper.DESTROY_CERTIFICATE,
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
        key: "certificateId",
        value: asset.destroyCertificate.certificateId,
      },
    });

    return await bfchainCore.transaction.createTransactionWithoutSignature<DestroyCertificateTransaction>(
      DestroyCertificateTransactionFactory,
      txbody,
      asset,
    );
  }

  async generateDestroyCertificate(
    argv: BFChainCoreTools.MyTransactionArgv,
    destroyCertificate: BFChainCore.DestroyCertificateJSON,
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
    bfchainCore: BFChainCore,
  ) {
    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecret);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,
      type: bfchainCore.transactionHelper.DESTROY_CERTIFICATE,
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
        key: "certificateId",
        value: destroyCertificate.certificateId,
      },
    });

    let trs = await bfchainCore.transaction.createTransaction<DestroyCertificateTransaction>(
      DestroyCertificateTransactionFactory,
      txbody,
      {
        destroyCertificate,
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

export const myDestroyCertificate = new MyDestroyCertificate();
