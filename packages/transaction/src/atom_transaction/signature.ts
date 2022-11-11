import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  SignatureTransaction,
  SignatureTransactionFactory,
  BFChainCore,
} from "@bfchain/core";

class MySignature extends TransactionBase<SignatureTransaction> {
  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: BFChainCore.SignatureAssetJSON,
    bfchainCore: BFChainCore,
  ) {
    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,

      subEnvParams: argv.subEnvParams || {},
      type: bfchainCore.transactionHelper.SIGNATURE,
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
    });

    return await bfchainCore.transaction.createTransactionWithoutSignature<SignatureTransaction>(
      SignatureTransactionFactory,
      txbody,
      asset,
    );
  }

  async generateSignature(
    argv: BFChainCoreTools.MyTransactionArgv,
    signature: {
      publicKey: string;
    },
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
    bfchainCore: BFChainCore,
    newSecondSecretInfo?: BFChainCoreTools.SecondSecretInfo,
  ) {
    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecretInfo);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,

      subEnvParams: argv.subEnvParams || {},
      type: bfchainCore.transactionHelper.SIGNATURE,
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
    });
    if (newSecondSecretInfo) {
      signature.publicKey = newSecondSecretInfo.useOld
        ? await bfchainCore.accountBaseHelper.getPublicKeyStringFromSecondSecret(
            argv.secret,
            newSecondSecretInfo.secondSecret,
          )
        : await bfchainCore.accountBaseHelper.getPublicKeyStringFromSecondSecretV2(
            argv.secret,
            newSecondSecretInfo.secondSecret,
          );
    }

    let trs = await bfchainCore.transaction.createTransaction<SignatureTransaction>(
      SignatureTransactionFactory,
      txbody,
      {
        signature,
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

export const mySignature = new MySignature();
