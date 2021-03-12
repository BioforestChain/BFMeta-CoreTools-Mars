import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  ToExchangeAssetTransaction,
  ToExchangeAssetTransactionFactory,
  BFChainCore,
} from "@bfchain/core";

class MyToExchangeAsset extends TransactionBase {
  async generateToExchangeAsset(
    argv: BFChainCoreTools.MyTransactionArgv,
    toExchangeAsset: BFChainCore.ToExchangeAssetJSON,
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
    toExchangeAsset.cipherPublicKeys = toExchangeAsset.cipherPublicKeys || [];
    for (const ciphertext of ciphertexts) {
      toExchangeAsset.cipherPublicKeys.push(
        await bfchainCore.accountBaseHelper.getPublicKeyStringFromSecret(ciphertext),
      );
    }
    const txbody = this.getTransactionBody({
      version: argv.version || 1,
      type: bfchainCore.transactionHelper.TO_EXCHANGE_ASSET,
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
    });

    let trs = await bfchainCore.transaction.createTransaction<ToExchangeAssetTransaction>(
      ToExchangeAssetTransactionFactory,
      txbody,
      {
        toExchangeAsset,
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

export const myToExchangeAsset = new MyToExchangeAsset();
