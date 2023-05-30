import * as fs from "node:fs";
import {
  LOCATION_NAME_OPERATION_TYPE,
  RECORD_OPERATION_TYPE,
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

  //#region 模拟账户表的变更
  private __accountsAssets: BFChainCore.AccountsAssetsChange = {};
  private __setAccountAsset(magic: string, address: string, assetType: string, amount: string) {
    const accountsAssets = this.__accountsAssets;
    if (!accountsAssets[magic]) {
      accountsAssets[magic] = {};
    }
    if (!accountsAssets[magic][address]) {
      accountsAssets[magic][address] = {};
    }
    if (accountsAssets[magic][address][assetType]) {
      accountsAssets[magic][address][assetType] = (
        BigInt(accountsAssets[magic][address][assetType]) + BigInt(amount)
      ).toString();
    } else {
      accountsAssets[magic][address][assetType] = amount;
    }
  }
  //#endregion

  private async getUsernameTransaction(
    sender: BFChainCoreTools.AccountModel,
    bfchainCore: BFChainCore,
  ) {
    const createTrs = async (fee = "AUTO") => {
      return await myUsername.generateUsername(
        {
          secret: sender.secret,
          secondSecret: sender.secondSecret,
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
    bfchainCore: BFChainCore,
  ) {
    const createTrs = async (fee = "AUTO") => {
      return await myDelegate.generateDelegate(
        {
          secret: sender.secret,
          secondSecret: sender.secondSecret,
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
    bfchainCore: BFChainCore,
  ) {
    const createTrs = async (fee = "AUTO") => {
      return await myAcceptVote.generateAcceptVote(
        {
          secret: sender.secret,
          secondSecret: sender.secondSecret,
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
    bfchainCore: BFChainCore,
  ) {
    const createTrs = async (fee = "AUTO") => {
      return await myTransferAsset.generateTransferAsset(
        {
          secret: sender.secret,
          secondSecret: sender.secondSecret,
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
    bfchainCore: BFChainCore,
  ) {
    const createTrs = async (fee = "AUTO") => {
      return await myLocationName.generateLocationName(
        {
          secret: sender.secret,
          secondSecret: sender.secondSecret,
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
    bfchainCore: BFChainCore,
  ) {
    const createTrs = async (fee = "AUTO") => {
      return await mySetLnsRecordValue.generateSetLnsRecordValue(
        {
          secret: sender.secret,
          secondSecret: sender.secondSecret,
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
    this.__accountsAssets = {};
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
    this.allAccount.genesisAccount = genesisAccount;
    const txWithIndexList: { index: number; trs: BFChainCore.Transaction }[] = [];
    txWithIndexList.push(await this.getLocationNameTransaction(genesisAccount, bfchainCore));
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
    const newDelegates: string[] = [];
    const nextRoundDelegates: BFChainCore.NextRoundDelegateJSON[] = [];
    for (const secret of tempSecret) {
      const address = await bfchainCore.accountBaseHelper.getAddressFromSecret(secret);
      newDelegates.push(address);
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
        await this.getUsernameTransaction(delegate, bfchainCore),
        await this.getDelegateTransaction(delegate, bfchainCore),
        await this.getAcceptVoteTransaction(delegate, bfchainCore),
      ];
      const totalFee = tempTrsWithIndexList.reduce(
        (acc_fee, twi) => (BigInt(acc_fee) + BigInt(twi.trs.fee)).toString(),
        "0",
      );
      if (totalFee !== "0") {
        txWithIndexList.push(
          await this.getTransferAssetTransaction(genesisAccount, delegate, totalFee, bfchainCore),
        );
      }
      txWithIndexList.push(...tempTrsWithIndexList);
      const d2 = Date.now();
      console.debug(
        `生成第 ${index} 批交易 总交易数量 ${txWithIndexList.length} 花费 ${d2 - d1} 毫秒`,
      );
      index++;
    }
    baseData.newDelegates = newDelegates;
    baseData.nextRoundDelegates = nextRoundDelegates;
    const transactionInBlock: BFChainCore.TransactionInBlock[] = [];
    const height = 1;
    const statistics = Resolve(BlockBaseStatisticsHelper, bfchainCore.moduleMap);
    const taskname = `coretools-generateBlock-${height}-transactions-${Math.random()}`;
    const statisticsInfoStr = `generateGenesisBlock`;
    const statisticsInfo = statistics.forceGetStatisticsInfoByBlock(taskname, statisticsInfoStr);
    const eventEmitter = new QueneEventEmitter() as BFChainCore.ApplyTransactionEventEmitter<{}>;
    eventEmitter.taskname = taskname;
    eventEmitter.on("verifyTransactionProfOfWork", ({ transaction, count }) => {
      return bfchainCore.transactionHelper.checkTransactionProfOfWork(
        transaction.signatureBuffer,
        count,
        "0",
      );
    });
    statistics.bindApplyTransactionEventEmiter(eventEmitter, statisticsInfo);
    const { transactionHelper } = bfchainCore;
    const { magic, assetType } = bfchainCore.config;
    let totalFee = BigInt(0);
    this.__setAccountAsset(magic, genesisAccount.address, assetType, baseData.genesisAmount);
    for (let i = 0; i < txWithIndexList.length; i++) {
      const { trs } = txWithIndexList[i];
      const trsWithIndex = TransactionInBlock.fromObject({
        tIndex: i,
        height: 1,
        transaction: trs,
      });
      transactionInBlock[transactionInBlock.length] = trsWithIndex;
      const { type, senderId, recipientId, fee } = trs;
      this.__setAccountAsset(magic, senderId, assetType, `-${fee}`);
      totalFee += BigInt(fee);
      if (type === transactionHelper.TRANSFER_ASSET) {
        const amount = (trs as TransferAssetTransaction).asset.transferAsset.amount;
        this.__setAccountAsset(magic, senderId, assetType, `-${amount}`);
        this.__setAccountAsset(magic, recipientId as string, assetType, amount);
      }
    }
    this.__setAccountAsset(magic, genesisAccount.address, assetType, totalFee.toString());
    baseData.assetChangeHash = await bfchainCore.blockHelper.calcAssetChangeHash(
      this.__accountsAssets,
    );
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
