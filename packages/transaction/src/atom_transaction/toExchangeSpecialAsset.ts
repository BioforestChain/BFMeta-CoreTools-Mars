import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  ToExchangeSpecialAssetTransaction,
  ToExchangeSpecialAssetTransactionFactory,
  BFChainCore,
} from "@bfchain/core";

class MyToExchangeSpecialAsset extends TransactionBase {
  async generateToExchangeSpecialAsset(
    argv: BFChainCoreTools.MyTransactionArgv,
    toExchangeSpecialAsset: BFChainCore.ToExchangeSpecialAssetJSON,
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
    toExchangeSpecialAsset.cipherPublicKeys = toExchangeSpecialAsset.cipherPublicKeys || [];
    for (const ciphertext of ciphertexts) {
      toExchangeSpecialAsset.cipherPublicKeys.push(
        await bfchainCore.accountBaseHelper.getPublicKeyStringFromSecret(ciphertext),
      );
    }

    const txbody = this.getTransactionBody({
      version: this.getVersion(),
      type: bfchainCore.transactionHelper.TO_EXCHANGE_SPECIAL_ASSET,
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

    let trs = await bfchainCore.transaction.createTransaction<ToExchangeSpecialAssetTransaction>(
      ToExchangeSpecialAssetTransactionFactory,
      txbody,
      {
        toExchangeSpecialAsset,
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

export const myToExchangeSpecialAsset = new MyToExchangeSpecialAsset();
