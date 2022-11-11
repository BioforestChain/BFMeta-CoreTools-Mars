import * as fs from "fs";
import {
  LOCATION_NAME_OPERATION_TYPE,
  RECORD_OPERATION_TYPE,
  TRANSACTION_ASSET_CHANGE_ACCOUNT_TYPE,
  GenesisBlock,
  TransactionInBlock,
  GenesisBlockFactory,
  TransferAssetTransaction,
  BlockBaseStatisticsHelper,
  BFChainCore,
} from "@bfchain/core";
import {
  myUsername,
  myDelegate,
  myAcceptVote,
  myLocationName,
  myTransferAsset,
  mySetLnsRecordValue,
} from "@bfchain/coretools-transaction";
import { BFChainSecret } from "@bfchain/coretools-secret";
import { QueneEventEmitter, Resolve } from "@bfchain/util";

export class MyGenesisBlock {
  private allAccount: {
    genesisAccount: BFChainCoreTools.AccountModel;
    delegates: BFChainCoreTools.AccountModel[];
  } = {
    genesisAccount: {
      secret: "",
    },
    delegates: [],
  };

  private _txs: { [address: string]: number } = {};

  private getTxs(address: string) {
    const count = this._txs[address] || 0;
    this._txs[address] = count + 1;
    return this._txs[address];
  }

  private setTxs() {
    this._txs = {};
  }

  private genesisBlock!: GenesisBlock;

  private netType = "testnet";

  private accountAssetMap = new Map<string, any>();
  //#region 模拟账户表的变更
  private initAccountAsset(
    genesisAccount: BFChainCoreTools.AccountModel,
    bfchainCore: BFChainCore,
  ) {
    this.accountAssetMap.set(
      `${genesisAccount.address}_${bfchainCore.config.magic}_${bfchainCore.config.assetType}`,
      BigInt(bfchainCore.config.genesisBlock.asset.genesisAsset.genesisAmount),
    );
  }

  private setAccountAsset(key: string, assetNumber: bigint) {
    const remainAsset = this.accountAssetMap.get(key);
    if (remainAsset) {
      this.accountAssetMap.set(key, remainAsset + assetNumber);
    } else {
      this.accountAssetMap.set(key, assetNumber);
    }
  }

  private getAccountAsset(key: string) {
    const assetNumber = this.accountAssetMap.get(key);
    return assetNumber ? assetNumber.toString() : "0";
  }
  //#endregion

  private async getUsernameTransaction(
    sender: BFChainCoreTools.AccountModel,
    maxFee: string,
    bfchainCore: BFChainCore,
  ) {
    const createTrs = async (fee = "AUTO") => {
      return await myUsername.generateUsername(
        {
          secret: sender.secret,
          secondSecretInfo: sender.secondSecret
            ? {
                secondSecret: sender.secondSecret,
                useOld: false,
              }
            : undefined,
          subEnvParams: {},
          maxFee,
          timestamp: 0,
          fee: fee === "AUTO" ? "1" : fee,
          applyBlockHeight: 1,
          effectiveBlockHeight: 1,
          dappid: "",
          lns: "",
          sourceIP: "",
          storage: {
            key: "alias",
            value: sender.username as string,
          },
        },
        {
          alias: sender.username as string,
        },
        {
          round: 1,
          equity: "0",
          txCount: 0,
        },
        bfchainCore,
      );
    };

    const trs = await createTrs(
      bfchainCore.transactionHelper.calcTransactionFee(
        await createTrs(),
        bfchainCore.config.minTransactionFeePerByte,
      ),
    );

    return {
      index: this.getTxs(trs.senderId),
      trs,
    };
  }

  private async getDelegateTransaction(
    sender: BFChainCoreTools.AccountModel,
    maxFee: string,
    bfchainCore: BFChainCore,
  ) {
    const createTrs = async (fee = "AUTO") => {
      return await myDelegate.generateDelegate(
        {
          secret: sender.secret,
          secondSecretInfo: sender.secondSecret
            ? {
                secondSecret: sender.secondSecret,
                useOld: false,
              }
            : undefined,
          subEnvParams: {},
          maxFee,
          timestamp: 0,
          fee: fee === "AUTO" ? "1" : fee,
          applyBlockHeight: 1,
          effectiveBlockHeight: 1,
          dappid: "",
          lns: "",
          sourceIP: "",
        },
        {
          round: 1,
          equity: "0",
          txCount: 0,
        },
        bfchainCore,
      );
    };

    const trs = await createTrs(
      bfchainCore.transactionHelper.calcTransactionFee(
        await createTrs(),
        bfchainCore.config.minTransactionFeePerByte,
      ),
    );

    return {
      index: this.getTxs(trs.senderId),
      trs,
    };
  }

  private async getAcceptVoteTransaction(
    sender: BFChainCoreTools.AccountModel,
    maxFee: string,
    bfchainCore: BFChainCore,
  ) {
    const createTrs = async (fee = "AUTO") => {
      return await myAcceptVote.generateAcceptVote(
        {
          secret: sender.secret,
          secondSecretInfo: sender.secondSecret
            ? {
                secondSecret: sender.secondSecret,
                useOld: false,
              }
            : undefined,
          subEnvParams: {},
          maxFee,
          timestamp: 0,
          fee: fee === "AUTO" ? "1" : fee,
          applyBlockHeight: 1,
          effectiveBlockHeight: 1,
          dappid: "",
          lns: "",
          sourceIP: "",
        },
        {
          round: 1,
          equity: "0",
          txCount: 0,
        },
        bfchainCore,
      );
    };

    const trs = await createTrs(
      bfchainCore.transactionHelper.calcTransactionFee(
        await createTrs(),
        bfchainCore.config.minTransactionFeePerByte,
      ),
    );

    return {
      index: this.getTxs(trs.senderId),
      trs,
    };
  }

  private async getTransferAssetTransaction(
    sender: BFChainCoreTools.AccountModel,
    recipient: BFChainCoreTools.AccountModel,
    amount: string,
    maxFee: string,
    bfchainCore: BFChainCore,
  ) {
    const createTrs = async (fee = "AUTO") => {
      return await myTransferAsset.generateTransferAsset(
        {
          secret: sender.secret,
          secondSecretInfo: sender.secondSecret
            ? {
                secondSecret: sender.secondSecret,
                useOld: false,
              }
            : undefined,
          subEnvParams: {},
          maxFee,
          recipientId: recipient.address,
          timestamp: 0,
          fee: fee === "AUTO" ? "1" : fee,
          applyBlockHeight: 1,
          effectiveBlockHeight: 1,
          dappid: "",
          lns: "",
          sourceIP: "",
          storage: {
            key: "assetType",
            value: bfchainCore.config.assetType,
          },
        },
        {
          sourceChainName: bfchainCore.config.chainName,
          sourceChainMagic: bfchainCore.config.magic,
          assetType: bfchainCore.config.assetType,
          amount,
        },
        {
          round: 1,
          equity: "0",
          txCount: 0,
        },
        bfchainCore,
      );
    };

    const trs = await createTrs(
      bfchainCore.transactionHelper.calcTransactionFee(
        await createTrs(),
        bfchainCore.config.minTransactionFeePerByte,
      ),
    );

    return {
      index: this.getTxs(trs.senderId),
      trs,
    };
  }

  private async getLocationNameTransaction(
    sender: BFChainCoreTools.AccountModel,
    maxFee: string,
    bfchainCore: BFChainCore,
  ) {
    const createTrs = async (fee = "AUTO") => {
      return await myLocationName.generateLocationName(
        {
          secret: sender.secret,
          secondSecretInfo: sender.secondSecret
            ? {
                secondSecret: sender.secondSecret,
                useOld: false,
              }
            : undefined,
          subEnvParams: {},
          maxFee,
          recipientId: sender.address,
          timestamp: 0,
          fee: fee === "AUTO" ? "1" : fee,
          applyBlockHeight: 1,
          effectiveBlockHeight: 1,
          dappid: "",
          lns: "",
          sourceIP: "",
          storage: {
            key: "name",
            value: bfchainCore.config.genesisBlock.asset.genesisAsset.genesisLocationName,
          },
        },
        {
          sourceChainName: bfchainCore.config.chainName,
          sourceChainMagic: bfchainCore.config.magic,
          name: bfchainCore.config.genesisBlock.asset.genesisAsset.genesisLocationName,
          operationType: LOCATION_NAME_OPERATION_TYPE.REGISTRATION,
        },
        {
          round: 1,
          equity: "0",
          txCount: 0,
        },
        bfchainCore,
      );
    };

    const trs = await createTrs(
      bfchainCore.transactionHelper.calcTransactionFee(
        await createTrs(),
        bfchainCore.config.minTransactionFeePerByte,
      ),
    );

    return {
      index: this.getTxs(trs.senderId),
      trs,
    };
  }

  private async getSetLnsRecordValueTransaction(
    sender: BFChainCoreTools.AccountModel,
    record: BFChainCore.LocationNameRecordJSON,
    maxFee: string,
    bfchainCore: BFChainCore,
  ) {
    const createTrs = async (fee = "AUTO") => {
      return await mySetLnsRecordValue.generateSetLnsRecordValue(
        {
          secret: sender.secret,
          secondSecretInfo: sender.secondSecret
            ? {
                secondSecret: sender.secondSecret,
                useOld: false,
              }
            : undefined,
          subEnvParams: {},
          maxFee,
          timestamp: 0,
          fee: fee === "AUTO" ? "1" : fee,
          applyBlockHeight: 1,
          effectiveBlockHeight: 1,
          dappid: "",
          lns: "",
          sourceIP: "",
          storage: {
            key: "name",
            value: bfchainCore.config.genesisBlock.asset.genesisAsset.genesisLocationName,
          },
        },
        {
          sourceChainName: bfchainCore.config.chainName,
          sourceChainMagic: bfchainCore.config.magic,
          name: bfchainCore.config.genesisBlock.asset.genesisAsset.genesisLocationName,
          operationType: RECORD_OPERATION_TYPE.ADD,
          addRecord: record,
        },
        {
          round: 1,
          equity: "0",
          txCount: 0,
        },
        bfchainCore,
      );
    };
    const trs = await createTrs(
      bfchainCore.transactionHelper.calcTransactionFee(
        await createTrs(),
        bfchainCore.config.minTransactionFeePerByte,
      ),
    );

    return {
      index: this.getTxs(trs.senderId),
      trs,
    };
  }

  async generateGenesisBlock(
    argv: BFChainCoreTools.GenerateBlockArgv,
    baseData: BFChainCore.GenesisAssetJSON,
    bfchainCore: BFChainCore,
  ) {
    baseData.bnid === "b" && (this.netType = "mainnet");
    const bfchainSecret = new BFChainSecret(bfchainCore.cryptoHelper);
    let genesisSecret = argv.genesisSecret;
    let delegatesSecret = argv.delegatesSecret;
    if (genesisSecret === undefined) {
      genesisSecret = await bfchainSecret.generatePassphrase(argv.lang);
    }

    if (delegatesSecret === undefined) {
      delegatesSecret = [];
    }

    do {
      if (!delegatesSecret.includes(genesisSecret)) {
        break;
      }
      genesisSecret = await bfchainSecret.generatePassphrase(argv.lang);
    } while (true);

    const { address, publicKey, keypair } = await myTransferAsset.getAccountBySecretAndSecondSecret(
      bfchainCore,
      genesisSecret,
    );
    const genesisAccount = {
      secret: genesisSecret,
      address,
      publicKey,
    };

    const maxFee = argv.maxFee;
    this.initAccountAsset(genesisAccount, bfchainCore);
    this.allAccount.genesisAccount = genesisAccount;
    const txWithIndexList: { index: number; trs: BFChainCore.Transaction }[] = [];
    txWithIndexList.push(
      await this.getLocationNameTransaction(genesisAccount, maxFee, bfchainCore),
    );
    const nextRoundDelegates: BFChainCore.NextRoundDelegateJSON[] = [];
    const totalDelegates = bfchainCore.config.genesisBlock.asset.genesisAsset.delegates;
    const tempSecret = delegatesSecret.slice(0, totalDelegates);
    if (tempSecret.length < totalDelegates) {
      do {
        if (tempSecret.length === totalDelegates) {
          break;
        }
        const newSecret = await bfchainSecret.generatePassphrase(argv.lang);
        if (!tempSecret.includes(newSecret)) {
          tempSecret[tempSecret.length] = newSecret;
        }
      } while (true);
    }

    let index = 0;
    for (const secret of tempSecret) {
      const address = await bfchainCore.accountBaseHelper.getAddressFromSecret(secret);
      if (nextRoundDelegates.length < baseData.blockPerRound) {
        nextRoundDelegates[nextRoundDelegates.length] = {
          address,
          equity: "0",
        };
      }
      const publicKey = await bfchainCore.accountBaseHelper.getPublicKeyStringFromSecret(secret);
      const delegate: BFChainCoreTools.AccountModel = {
        secret,
        address,
        publicKey,
        username: `${baseData.chainName}${index + 1}`,
      };
      const d1 = Date.now();
      this.allAccount["delegates"].push(delegate);
      const tempTrsWithIndexList = [
        await this.getUsernameTransaction(delegate, maxFee, bfchainCore),
        await this.getDelegateTransaction(delegate, maxFee, bfchainCore),
        await this.getAcceptVoteTransaction(delegate, maxFee, bfchainCore),
      ];
      const totalFee = tempTrsWithIndexList.reduce(
        (acc_fee, twi) => (BigInt(acc_fee) + BigInt(twi.trs.fee)).toString(),
        "0",
      );
      if (totalFee !== "0") {
        txWithIndexList.push(
          await this.getTransferAssetTransaction(
            genesisAccount,
            delegate,
            totalFee,
            maxFee,
            bfchainCore,
          ),
        );
      }
      txWithIndexList.push(...tempTrsWithIndexList);
      const d2 = Date.now();
      console.debug(
        `生成第 ${index} 批交易 总交易数量 ${txWithIndexList.length} 花费 ${d2 - d1} 毫秒`,
      );
      index++;
    }
    baseData.nextRoundDelegates = nextRoundDelegates;
    let count = 0;
    const transactionInBlock: BFChainCore.TransactionInBlock[] = [];
    const height = 1;
    const statistics = Resolve(BlockBaseStatisticsHelper, bfchainCore.moduleMap);
    const taskname = `coretools-generateBlock-${height}-transactions-${Math.random()}`;
    const statisticsInfoStr = `generateGenesisBlock`;
    const statisticsInfo = statistics.forceGetStatisticsInfoByBlock(taskname, statisticsInfoStr);
    const eventEmitter = new QueneEventEmitter() as BFChainCore.ApplyTransactionEventEmitter<{}>;
    eventEmitter.taskname = taskname;
    // eventEmitter.on("verifyTransactionProfOfWork", ({ transaction, count }) => {
    //   return bfchainCore.transactionHelper.checkTransactionProfOfWork(transaction.signatureBuffer, {
    //     accountParticipation: "0",
    //     accountNumberOfTransactionInBlock: count,
    //   });
    // });
    eventEmitter.on("verifyTransactionProfOfWork", ({ transaction, count }) => {
      return bfchainCore.transactionHelper.checkTransactionProfOfWork(
        transaction.signatureBuffer,
        count,
        "0",
      );
    });
    statistics.bindApplyTransactionEventEmiter(eventEmitter, statisticsInfo);
    const { transactionHelper, chainAssetInfoHelper } = bfchainCore;
    const chainAssetType = bfchainCore.config.assetType;
    for (let i = 0; i < txWithIndexList.length; i++) {
      const { index, trs } = txWithIndexList[i];
      const { senderId, recipientId, type, fee, fromMagic } = trs;
      let amount = "0";
      if (type === transactionHelper.TRANSFER_ASSET) {
        amount = (trs as TransferAssetTransaction).asset.transferAsset.amount;
      }
      const chainAssetInfo = chainAssetInfoHelper.getAssetInfo(fromMagic, chainAssetType);
      const assetChanges: {
        accountType: number;
        magic: string;
        assetType: string;
        assetNumber: string;
      }[] = [];
      const key = `${senderId}_${fromMagic}_${chainAssetType}`;
      const totalSpend = BigInt("-" + amount) + BigInt("-" + fee);
      this.setAccountAsset(key, totalSpend);
      assetChanges[assetChanges.length] = {
        accountType: TRANSACTION_ASSET_CHANGE_ACCOUNT_TYPE.SENDER,
        magic: fromMagic,
        assetType: chainAssetType,
        assetNumber: this.getAccountAsset(key),
      };
      if (recipientId) {
        const rkey = `${recipientId}_${fromMagic}_${chainAssetType}`;
        this.setAccountAsset(rkey, BigInt(amount));
        assetChanges[assetChanges.length] = {
          accountType: TRANSACTION_ASSET_CHANGE_ACCOUNT_TYPE.RECIPIENT,
          magic: fromMagic,
          assetType: chainAssetType,
          assetNumber: this.getAccountAsset(rkey),
        };
      }
      const transactionAssetChanges: BFChainCore.TransactionAssetChangeJSON[] = [];
      for (const assetChange of assetChanges) {
        const { accountType, magic, assetType, assetNumber } = assetChange;
        const asset = statisticsInfo.getAssetStatistic(chainAssetInfo);
        if (!asset) {
          throw new Error("Statistic asset lose");
        }
        transactionAssetChanges[transactionAssetChanges.length] = {
          accountType,
          sourceChainMagic: magic,
          assetType,
          assetPrealnum: assetNumber,
        };
      }

      const trsWithIndex = TransactionInBlock.fromObject({
        tIndex: i,
        height: 1,
        transactionAssetChanges:
          bfchainCore.transactionHelper.sortTransactionAssetChanges(transactionAssetChanges),
        transaction: trs,
      });
      transactionInBlock[transactionInBlock.length] = trsWithIndex;
    }
    this.genesisBlock = await bfchainCore.block.generateBlock(
      GenesisBlockFactory,
      {
        version: bfchainCore.config.version,
        height: 1,
        timestamp: 0,
        generatorPublicKey: genesisAccount.publicKey,
        generatorEquity: "0",
        previousBlockSignature: "",
      },
      {
        genesisAsset: baseData,
      },
      (async function* jj() {
        for (const item of transactionInBlock) {
          yield item;
        }
      })(),
      keypair,
      undefined,
      eventEmitter as any,
    );
    statisticsInfo.unref(statisticsInfoStr);

    this.setTxs();

    return { genesisBlock: this.genesisBlock, allAccount: this.allAccount };
  }

  getGenesisBlock() {
    if (!this.genesisBlock) {
      throw new Error("Please generate genesisBlock as first");
    }
    return this.genesisBlock.toJSON();
  }

  getAllAccount() {
    if (!this.genesisBlock) {
      throw new Error("Please generate genesisBlock as first");
    }
    return this.allAccount;
  }

  saveGenesisBlock(fileRootPath: string) {
    if (!fs.existsSync(fileRootPath)) {
      fs.mkdirSync(fileRootPath, { recursive: true });
    }
    const { genesisAsset } = this.genesisBlock.asset;
    const realPath = `${fileRootPath}/${genesisAsset.assetType.toLowerCase()}-genesisBlock-${
      this.netType
    }-${genesisAsset.blockPerRound}b-${genesisAsset.forgeInterval}s.json`;
    console.debug(`begin to write genesis block ${realPath}`);
    fs.writeFileSync(realPath, JSON.stringify(this.genesisBlock.toJSON(), null, 4));
    console.debug(`write genesis block success`);
  }

  saveAllAccounts(fileRootPath: string) {
    if (!fs.existsSync(fileRootPath)) {
      fs.mkdirSync(fileRootPath, { recursive: true });
    }
    const { genesisAsset } = this.genesisBlock.asset;
    const realPath = `${fileRootPath}/${genesisAsset.assetType.toLowerCase()}-allAccount-${
      this.netType
    }-${genesisAsset.blockPerRound}b-${genesisAsset.forgeInterval}s.json`;
    console.debug(`begin to write all accounts ${realPath}`);
    fs.writeFileSync(realPath, JSON.stringify(this.allAccount, null, 4));
    console.debug(`write all account success`);
  }
}

export const myGenesisBlock = new MyGenesisBlock();
