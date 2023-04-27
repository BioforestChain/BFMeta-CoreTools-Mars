import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  BeExchangeAnyMultiAllTransaction,
  BeExchangeAnyMultiAllTransactionFactory,
  BFChainCore,
} from "@bfchain/core";

class MyBeExchangeAnyMultiAll extends TransactionBase<BeExchangeAnyMultiAllTransaction> {
  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: {
      beExchangeAnyMultiAll: BFChainCore.BeExchangeAnyMultiAllJSON;
    },
    bfchainCore: BFChainCore,
  ) {
    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const beExchangeAnyMultiAll = asset.beExchangeAnyMultiAll;
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,
      type: bfchainCore.transactionHelper.BE_EXCHANGE_ANY_MULTI_ALL,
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
        key: "transactionSignature",
        value: beExchangeAnyMultiAll.transactionSignature,
      },
    });

    return await bfchainCore.transaction.createTransactionWithoutSignature<BeExchangeAnyMultiAllTransaction>(
      BeExchangeAnyMultiAllTransactionFactory,
      txbody,
      {
        beExchangeAnyMultiAll: {
          transactionSignature: beExchangeAnyMultiAll.transactionSignature,
          ciphertextSignature: beExchangeAnyMultiAll.ciphertextSignature,
          toExchangeAssets: beExchangeAnyMultiAll.toExchangeAssets,
          beExchangeAssets: beExchangeAnyMultiAll.beExchangeAssets,
        },
      },
    );
  }

  async generateBeExchangeAnyMultiAll(
    argv: BFChainCoreTools.MyTransactionArgv,
    beExchangeAnyMultiAll: BFChainCore.BeExchangeAnyMultiAllJSON,
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
    bfchainCore: BFChainCore,
    ciphertext?: string,
  ) {
    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecretInfo);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,
      type: bfchainCore.transactionHelper.BE_EXCHANGE_ANY_MULTI_ALL,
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
        key: "transactionSignature",
        value: beExchangeAnyMultiAll.transactionSignature,
      },
    });
    let ciphertextSignature!: BFChainCore.AccountSignatureJSON;
    if (ciphertext !== undefined) {
      ciphertextSignature = await this.getCiphertextSignature(
        ciphertext,
        address,
        beExchangeAnyMultiAll.transactionSignature,
        bfchainCore,
      );
    }

    let trs = await bfchainCore.transaction.createTransaction<BeExchangeAnyMultiAllTransaction>(
      BeExchangeAnyMultiAllTransactionFactory,
      txbody,
      {
        beExchangeAnyMultiAll: {
          transactionSignature: beExchangeAnyMultiAll.transactionSignature,
          ciphertextSignature,
          toExchangeAssets: beExchangeAnyMultiAll.toExchangeAssets,
          beExchangeAssets: beExchangeAnyMultiAll.beExchangeAssets,
        },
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

export const myBeExchangeAnyMultiAll = new MyBeExchangeAnyMultiAll();
