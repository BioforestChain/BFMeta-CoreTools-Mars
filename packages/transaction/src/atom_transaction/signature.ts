import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  SignatureTransaction,
  SignatureTransactionFactory,
  BFChainCore,
} from "@bfchain/core";

class MySignature extends TransactionBase {
  async generateSignature(
    argv: BFChainCoreTools.MyTransactionArgv,
    signature: {
      publicKey: string;
    },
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
      version: this.getVersion(),
      type: bfchainCore.transactionHelper.SIGNATURE,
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
    });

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
