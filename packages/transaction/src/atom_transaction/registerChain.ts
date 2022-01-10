import { TransactionBase } from "./_txbase";
import {
  RANGE_TYPE,
  RegisterChainTransaction,
  RegisterChainTransactionFactory,
  BFChainCore,
} from "@bfchain/core";
import { parseHexToArrayBuffer } from "@bfchain/util";

class MyRegisterChain extends TransactionBase<RegisterChainTransaction> {
  async getTransactionWithoutSignature(
    argv: BFChainCoreTools.MyTransactionOptions,
    asset: BFChainCore.RegisterChainAssetJSON,
    bfchainCore: BFChainCore,
  ) {
    const publicKey = argv.publicKey;
    const address = await bfchainCore.accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    const genesisBlock = bfchainCore.blockHelper.genesisBlockBaseInfoReader(
      parseHexToArrayBuffer(asset.registerChain.genesisBlock),
    );
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,
      type: bfchainCore.transactionHelper.REGISTER_CHAIN,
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
        key: "magic",
        value: genesisBlock.magic,
      },
    });

    return await bfchainCore.transaction.createTransactionWithoutSignature<RegisterChainTransaction>(
      RegisterChainTransactionFactory,
      txbody,
      asset,
    );
  }

  async generateRegisterChain(
    argv: BFChainCoreTools.MyTransactionArgv,
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
    genesisBlockHexString: string,
    bfchainCore: BFChainCore,
  ) {
    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.getAccountBySecretAndSecondSecret(bfchainCore, argv.secret, argv.secondSecretInfo);
    const genesisBlock = bfchainCore.blockHelper.genesisBlockBaseInfoReader(
      parseHexToArrayBuffer(genesisBlockHexString),
    );
    const txbody = this.getTransactionBody({
      version: argv.version || bfchainCore.config.version,
      type: bfchainCore.transactionHelper.REGISTER_CHAIN,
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
        key: "magic",
        value: genesisBlock.magic,
      },
    });

    let trs = await bfchainCore.transaction.createTransaction<RegisterChainTransaction>(
      RegisterChainTransactionFactory,
      txbody,
      {
        registerChain: {
          genesisBlock: genesisBlockHexString,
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

export const myRegisterChain = new MyRegisterChain();
