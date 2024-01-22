import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  IssueEntityMultiTransaction,
  IssueEntityMultiTransactionFactory,
  BFChainCore,
} from "@bfchain/core";

class MyIssueEntityMultiV1 extends TransactionBase<IssueEntityMultiTransaction> {
  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: BFChainCore.IssueEntityMultiAssetJSON,
    bfchainCore: BFChainCore,
  ) {
    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,
      type: bfchainCore.transactionHelper.ISSUE_ENTITY_MULTI,
      senderId: address,
      senderPublicKey: publicKey,
      senderSecondPublicKey: argv.secondPublicKey,
      recipientId: argv.recipientId || address,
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
        key: "factoryId",
        value: asset.issueEntityMulti.entityFactory.factoryId,
      },
    });

    return await bfchainCore.transaction.createTransactionWithoutSignature<IssueEntityMultiTransaction>(
      IssueEntityMultiTransactionFactory,
      txbody,
      asset,
    );
  }

  async generateEntityMulti(
    argv: BFChainCoreTools.MyTransactionArgv,
    issueEntityMulti: BFChainCore.IssueEntityMultiJSON,
    bfchainCore: BFChainCore,
  ) {
    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecret);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,
      type: bfchainCore.transactionHelper.ISSUE_ENTITY_MULTI,
      senderId: address,
      senderPublicKey: publicKey,
      senderSecondPublicKey: secondPublicKey,
      recipientId: argv.recipientId || address,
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
        key: "factoryId",
        value: issueEntityMulti.entityFactory.factoryId,
      },
    });

    let trs = await bfchainCore.transaction.createTransaction<IssueEntityMultiTransaction>(
      IssueEntityMultiTransactionFactory,
      txbody,
      {
        issueEntityMulti,
      },
      keypair,
      secondKeypair,
      undefined,
    );

    return trs;
  }
}

export const myIssueEntityMultiV1 = new MyIssueEntityMultiV1();
