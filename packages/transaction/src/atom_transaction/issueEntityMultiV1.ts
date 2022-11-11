import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  IssueEntityMultiTransactionV1,
  IssueEntityMultiTransactionFactoryV1,
  BFChainCore,
} from "@bfchain/core";

class MyIssueEntityMultiV1 extends TransactionBase<IssueEntityMultiTransactionV1> {
  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: BFChainCore.IssueEntityMultiAssetV1JSON,
    bfchainCore: BFChainCore,
  ) {
    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,

      subEnvParams: argv.subEnvParams || {},
      type: bfchainCore.transactionHelper.ISSUE_ENTITY_MULTI,
      senderId: address,
      senderPublicKey: publicKey,
      senderSecondPublicKey: argv.secondPublicKey,
      maxFee: argv.maxFee,
      recipientId: argv.recipientId || address,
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
        key: "factoryId",
        value: asset.issueEntityMulti.entityFactory.factoryId,
      },
    });

    return await bfchainCore.transaction.createTransactionWithoutSignature<IssueEntityMultiTransactionV1>(
      IssueEntityMultiTransactionFactoryV1,
      txbody,
      asset,
    );
  }

  async generateEntityMulti(
    argv: BFChainCoreTools.MyTransactionArgv,
    issueEntityMulti: BFChainCore.IssueEntityMultiV1JSON,
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
    bfchainCore: BFChainCore,
  ) {
    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecretInfo);
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,

      subEnvParams: argv.subEnvParams || {},
      type: bfchainCore.transactionHelper.ISSUE_ENTITY_MULTI,
      senderId: address,
      senderPublicKey: publicKey,
      senderSecondPublicKey: secondPublicKey,
      maxFee: argv.maxFee,
      recipientId: argv.recipientId || address,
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
        key: "factoryId",
        value: issueEntityMulti.entityFactory.factoryId,
      },
    });

    let trs = await bfchainCore.transaction.createTransaction<IssueEntityMultiTransactionV1>(
      IssueEntityMultiTransactionFactoryV1,
      txbody,
      {
        issueEntityMulti,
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

export const myIssueEntityMultiV1 = new MyIssueEntityMultiV1();
