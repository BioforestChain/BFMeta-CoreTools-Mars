import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  ToExchangeAnyMultiAllTransaction,
  ToExchangeAnyMultiAllTransactionFactory,
  BFChainCore,
} from "@bfchain/core";

class MyToExchangeAnyMultiAll extends TransactionBase<ToExchangeAnyMultiAllTransaction> {
  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: BFChainCore.ToExchangeAnyMultiAllAssetJSON,
    bfchainCore: BFChainCore,
  ) {
    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,
      type: bfchainCore.transactionHelper.TO_EXCHANGE_ANY_MULTI_ALL,
      senderId: address,
      senderPublicKey: publicKey,
      senderSecondPublicKey: argv.secondPublicKey,
      recipientId: argv.recipientId,
      rangeType: argv.rangeType ? Number(argv.rangeType) : RANGE_TYPE.EMPTY,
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
    });

    return await bfchainCore.transaction.createTransactionWithoutSignature<ToExchangeAnyMultiAllTransaction>(
      ToExchangeAnyMultiAllTransactionFactory,
      txbody,
      asset,
    );
  }

  async generateToExchangeAnyMultiAll(
    argv: BFChainCoreTools.MyTransactionArgv,
    toExchangeAnyMultiAll: BFChainCore.ToExchangeAnyMultiAllJSON,
    ciphertexts: string[] = [],
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
    bfchainCore: BFChainCore,
  ) {
    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecretInfo);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,
      type: bfchainCore.transactionHelper.TO_EXCHANGE_ANY_MULTI_ALL,
      senderId: address,
      senderPublicKey: publicKey,
      senderSecondPublicKey: secondPublicKey,
      recipientId: argv.recipientId,
      rangeType: argv.rangeType ? Number(argv.rangeType) : RANGE_TYPE.EMPTY,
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
    });
    toExchangeAnyMultiAll.cipherPublicKeys = toExchangeAnyMultiAll.cipherPublicKeys || [];
    for (const ciphertext of ciphertexts) {
      toExchangeAnyMultiAll.cipherPublicKeys.push(
        await bfchainCore.accountBaseHelper.getPublicKeyStringFromSecret(ciphertext),
      );
    }

    let trs = await bfchainCore.transaction.createTransaction<ToExchangeAnyMultiAllTransaction>(
      ToExchangeAnyMultiAllTransactionFactory,
      txbody,
      {
        toExchangeAnyMultiAll,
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

export const myToExchangeAnyMultiAll = new MyToExchangeAnyMultiAll();
