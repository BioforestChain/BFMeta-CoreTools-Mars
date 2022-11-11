import type { MarkTransaction } from "@bfchain/core-model";
import type { BaseHelper } from "@bfchain/core-helper-type";
import type { BlockHelper } from "@bfchain/core-helper-block";
import type { ChainTimeHelper } from "@bfchain/core-helper-chain-time";
import type { AccountBaseHelper } from "@bfchain/core-helper-account-base";
import type { TransactionCore } from "@bfchain/core-transaction";
import { Injectable } from "@bfchain/util-dep-inject";
import { MarkTransactionFactory } from "@bfchain/core-transaction";
import { RANGE_TYPE, RECORD_TYPE } from "@bfchain/core-model";

@Injectable()
export class AddressLns {
  private __getPowInfo(
    blockHelper: BlockHelper,
    configHelper: BFChainCore.ConfigHelper,
    applyBlockHeight: number,
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
  ) {
    const curRound = blockHelper.calcRoundByHeight(applyBlockHeight);
    let equity = "0";
    if (curRound - 1 === accountPowInfo.round) {
      equity = accountPowInfo.equity;
    }
    return applyBlockHeight > configHelper.tpowOfWorkExemptionBlocks
      ? {
          count: accountPowInfo.txCount,
          participation: equity,
        }
      : undefined;
  }

  private __getKeypairFromSecret(accountBaseHelper: AccountBaseHelper, secret: string) {
    return accountBaseHelper.createSecretKeypair(secret);
  }

  private __getSecondKeypairFromSecretAndSecondSecret(
    accountBaseHelper: AccountBaseHelper,
    secret: string,
    secondSecret: string,
  ) {
    return accountBaseHelper.createSecondSecretKeypair(secret, secondSecret);
  }

  private async __getAccountBySecretAndSecondSecret(
    accountBaseHelper: AccountBaseHelper,
    secret: string,
    secondSecret?: string,
  ) {
    const keypair = await this.__getKeypairFromSecret(accountBaseHelper, secret);
    const secondKeypair = secondSecret
      ? await this.__getSecondKeypairFromSecretAndSecondSecret(
          accountBaseHelper,
          secret,
          secondSecret,
        )
      : undefined;
    const publicKey = keypair.publicKey.toString("hex");
    const secondPublicKey = secondKeypair ? secondKeypair.publicKey.toString("hex") : undefined;
    const address = await accountBaseHelper.getAddressFromPublicKeyString(publicKey);
    return {
      address,
      publicKey,
      keypair,
      secondPublicKey,
      secondKeypair,
    };
  }

  async generateMarkTransaction(
    argv: BFChainCoreTools.MarkTransactionArgv,
    mark: BFChainCore.MarkJSON,
    accountPowInfo: BFChainCoreTools.AccountPowInfoModel,
    transactionCore: TransactionCore,
    chainTimeHelper: ChainTimeHelper,
    blockHelper: BlockHelper,
  ) {
    const { address, publicKey, secondPublicKey, keypair, secondKeypair } =
      await this.__getAccountBySecretAndSecondSecret(
        transactionCore.accountBaseHelper,
        argv.secret,
        argv.secondSecret,
      );

    const txBody: BFChainCore.TxBodyJSON = {
      version: transactionCore.config.version,

      subEnvParams: argv.subEnvParams || {},
      type: transactionCore.transactionHelper.MARK, // 交易类型
      senderId: address, // 发起者地址
      senderPublicKey: publicKey, // 发起者公钥
      senderSecondPublicKey: secondPublicKey, // 发起者二次公钥
      maxFee: argv.maxFee,
      recipientId: argv.recipientId,
      rangeType: argv.rangeType || RANGE_TYPE.EMPTY,
      range: argv.range || [], // 接收账户地址
      remark: argv.remark || {},
      dappid: argv.dappid,
      lns: argv.lns,
      fromMagic: argv.fromMagic || transactionCore.config.magic,
      toMagic: argv.toMagic || transactionCore.config.magic,

      timestamp: argv.timestamp || chainTimeHelper.getTimestamp(),
      fee: argv.fee,
      sourceIP: argv.sourceIP,
      applyBlockHeight: argv.applyBlockHeight,
      effectiveBlockHeight:
        argv.effectiveBlockHeight ||
        argv.applyBlockHeight + transactionCore.config.maxApplyAndConfirmedBlockHeightDiff,
      storage: {
        key: "dappid",
        value: mark.dapp.dappid,
      },
    };
    argv.effectiveBlockHeight && (txBody.effectiveBlockHeight = argv.effectiveBlockHeight);

    let trs = await transactionCore.createTransaction<MarkTransaction>(
      MarkTransactionFactory,
      txBody,
      {
        mark,
      },
      keypair,
      secondKeypair,
      undefined,
      undefined,
    );

    const pow = this.__getPowInfo(
      blockHelper,
      transactionCore.config,
      argv.applyBlockHeight,
      accountPowInfo,
    );
    if (pow) {
      trs = await transactionCore.transactionPowCalculator(trs, pow, keypair, secondKeypair);
    }

    return trs;
  }

  getPeerFromMarkTransaction(
    markTransaction: BFChainCore.MarkTransactionJSON | MarkTransaction,
    baseHelper: BaseHelper,
  ) {
    const recipientId = markTransaction.recipientId;
    const { action, content } = markTransaction.asset.mark;
    if (baseHelper.isMakeUpWithNumber(action)) {
      if (Number(action) === RECORD_TYPE.IPV4) {
        if (!baseHelper.isIpV4(content)) {
          return undefined;
        }
        return {
          ip: content,
          mac: recipientId.slice(1),
        };
      }

      if (Number(action) === RECORD_TYPE.IPV6) {
        if (!baseHelper.isIpV6(content)) {
          return undefined;
        }
        return {
          ip: content,
          mac: recipientId.slice(1),
        };
      }
    }

    return undefined;
  }
}
