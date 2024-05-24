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
  Transaction,
  IssueEntityFactoryTransactionV1,
} from "@bfchain/core";
import {
  myLocationName,
  myTransferAsset,
  mySetLnsRecordValue,
  myIssueEntityFactoryV1,
  myIssueEntity,
} from "@bfchain/coretools-transaction";
import { BFChainSecret } from "@bfchain/coretools-secret";
import { QueneEventEmitter, Resolve } from "@bfchain/util";

export class MyGenesisBlock {
  private allAccount: {
    genesisAccount: BFChainCoreTools.AccountModel;
    genesisGenerators: BFChainCoreTools.AccountModel[];
  } = {
    genesisAccount: {
      secret: "",
    },
    genesisGenerators: [],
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

  private async __getTransferAssetTransaction(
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
        bfchainCore,
      );
    };
    let trs = await createTrs();
    trs = await createTrs(
      bfchainCore.transactionHelper
        .calcTransactionMinFee(
          trs,
          trs.getBytes().length,
          bfchainCore.config.minTransactionFeePerByte,
        )
        .toString(),
    );
    return {
      index: this.getTxs(trs.senderId),
      trs,
    };
  }

  private async __getLocationNameTransaction(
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
        bfchainCore,
      );
    };
    let trs = await createTrs();
    trs = await createTrs(
      bfchainCore.transactionHelper
        .calcTransactionMinFee(
          trs,
          trs.getBytes().length,
          bfchainCore.config.minTransactionFeePerByte,
        )
        .toString(),
    );
    return {
      index: this.getTxs(trs.senderId),
      trs,
    };
  }

  private async __getIssueEntityFactoryTransaction(
    sender: BFChainCoreTools.AccountModel,
    factoryId: string,
    entityPrealnum: string,
    bfchainCore: BFChainCore,
  ) {
    const createTrs = async (fee = "AUTO") => {
      return await myIssueEntityFactoryV1.generateEntityFactory(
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
            key: "factoryId",
            value: factoryId,
          },
        },
        {
          sourceChainName: bfchainCore.config.chainName,
          sourceChainMagic: bfchainCore.config.magic,
          factoryId: factoryId,
          entityPrealnum,
          entityFrozenAssetPrealnum: "0",
          purchaseAssetPrealnum: "0",
        },
        bfchainCore,
      );
    };
    let trs = await createTrs();
    trs = await createTrs(
      bfchainCore.transactionHelper
        .calcTransactionMinFee(
          trs,
          trs.getBytes().length,
          bfchainCore.config.minTransactionFeePerByte,
        )
        .toString(),
    );
    return {
      index: this.getTxs(trs.senderId),
      trs,
    };
  }

  private async __getIssueEntityTransaction(
    sender: BFChainCoreTools.AccountModel,
    factory: BFChainCore.IssueEntityFactoryJSON,
    entityFactoryPossessor: string,
    index: string,
    bfchainCore: BFChainCore,
  ) {
    const entityId = `${factory.factoryId}_${factory.factoryId}${index}`;
    const createTrs = async (fee = "AUTO") => {
      return await myIssueEntity.generateEntity(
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
            key: "entityId",
            value: entityId,
          },
        },
        {
          sourceChainName: bfchainCore.config.chainName,
          sourceChainMagic: bfchainCore.config.magic,
          entityId,
          entityFactoryPossessor,
          entityFactory: factory,
          taxAssetPrealnum: "0",
          taxAssetRecipientId: sender.address,
        },
        bfchainCore,
      );
    };
    let trs = await createTrs();
    trs = await createTrs(
      bfchainCore.transactionHelper
        .calcTransactionMinFee(
          trs,
          trs.getBytes().length,
          bfchainCore.config.minTransactionFeePerByte,
        )
        .toString(),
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
    let genesisGeneratorsSecrets = argv.genesisGeneratorsSecrets;
    if (genesisSecret === undefined) {
      genesisSecret = await bfchainSecret.generatePassphrase(argv.lang);
    }

    if (genesisGeneratorsSecrets === undefined) {
      genesisGeneratorsSecrets = [];
    }

    do {
      if (!genesisGeneratorsSecrets.includes(genesisSecret)) {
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
    txWithIndexList.push(await this.__getLocationNameTransaction(genesisAccount, bfchainCore));
    const entityFactory = await this.__getIssueEntityFactoryTransaction(
      genesisAccount,
      "forge",
      "1000",
      bfchainCore,
    );
    txWithIndexList.push(entityFactory);
    txWithIndexList.push(
      await this.__getIssueEntityFactoryTransaction(genesisAccount, "share", "10000", bfchainCore),
    );
    const totalGenerators = baseData.whetherToAllowGeneratorContinusElections
      ? baseData.blockPerRound
      : baseData.blockPerRound * 2;
    const tempSecret = genesisGeneratorsSecrets.slice(0, totalGenerators);
    if (tempSecret.length < totalGenerators) {
      do {
        if (tempSecret.length === totalGenerators) {
          break;
        }
        const newSecret = await bfchainSecret.generatePassphrase(argv.lang);
        if (!tempSecret.includes(newSecret)) {
          tempSecret[tempSecret.length] = newSecret;
        }
      } while (true);
    }

    let entityIndex = 0;
    const getEntityIndex = () => {
      entityIndex++;
      return "0".repeat(4 - entityIndex.toString().length) + entityIndex;
    };
    let index = 0;
    const nextRoundGenerators: BFChainCore.NextRoundGeneratorJSON[] = [];
    for (const secret of tempSecret) {
      const address = await bfchainCore.accountBaseHelper.getAddressFromSecret(secret);
      if (nextRoundGenerators.length < baseData.blockPerRound) {
        nextRoundGenerators[nextRoundGenerators.length] = {
          address,
          numberOfForgeEntities: 0,
        };
      }
      const publicKey = await bfchainCore.accountBaseHelper.getPublicKeyStringFromSecret(secret);
      const generator: BFChainCoreTools.AccountModel = {
        secret,
        address,
        publicKey,
        username: `${baseData.chainName}${index + 1}`,
      };
      const d1 = Date.now();
      this.allAccount["genesisGenerators"].push(generator);
      const tempTrsWithIndexList: {
        index: number;
        trs: Transaction;
      }[] = [];
      for (let i = 0; i < 4; i++) {
        tempTrsWithIndexList.push(
          await this.__getIssueEntityTransaction(
            generator,
            entityFactory.trs.asset.issueEntityFactory,
            entityFactory.trs.senderId,
            getEntityIndex(),
            bfchainCore,
          ),
        );
      }
      const totalFee = tempTrsWithIndexList.reduce(
        (acc_fee, twi) => (BigInt(acc_fee) + BigInt(twi.trs.fee)).toString(),
        "0",
      );
      if (totalFee !== "0") {
        txWithIndexList.push(
          await this.__getTransferAssetTransaction(
            genesisAccount,
            generator,
            totalFee,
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
    baseData.nextRoundGenerators = nextRoundGenerators;
    const transactionInBlock: BFChainCore.TransactionInBlock[] = [];
    const height = 1;
    const statistics = Resolve(BlockBaseStatisticsHelper, bfchainCore.moduleMap);
    const taskname = `coretools-generateBlock-${height}-transactions-${Math.random()}`;
    const statisticsInfoStr = `generateGenesisBlock`;
    const statisticsInfo = statistics.forceGetStatisticsInfoByBlock(taskname, statisticsInfoStr);
    const eventEmitter = new QueneEventEmitter() as BFChainCore.ApplyTransactionEventEmitter<{}>;
    eventEmitter.blockRewardsGetter = async (height: number) => {
      const { maxSupply, genesisAmount, basicRewards } = bfchainCore.config;
      const diff = BigInt(maxSupply) - BigInt(genesisAmount);
      const _basicRewards = BigInt(basicRewards);
      return diff > BigInt(0)
        ? diff >= _basicRewards
          ? basicRewards.toString()
          : diff.toString()
        : "0";
    };
    eventEmitter.taskname = taskname;
    statistics.bindApplyTransactionEventEmiter(eventEmitter, statisticsInfo);
    const { transactionHelper } = bfchainCore;
    const { magic, assetType } = bfchainCore.config;
    let totalRewards = BigInt(await eventEmitter.blockRewardsGetter(1));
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
      totalRewards += BigInt(fee);
      if (type === transactionHelper.TRANSFER_ASSET) {
        const amount = (trs as TransferAssetTransaction).asset.transferAsset.amount;
        this.__setAccountAsset(magic, senderId, assetType, `-${amount}`);
        this.__setAccountAsset(magic, recipientId as string, assetType, amount);
      }
      if (type === transactionHelper.ISSUE_ENTITY_FACTORY_V1) {
        const destoryAmount =
          bfchainCore.transactionHelper.calcDestroyMainAssetsOfIsseuEntityFactory(
            (trs as IssueEntityFactoryTransactionV1).asset.issueEntityFactory.entityPrealnum,
          );
        this.__setAccountAsset(magic, senderId, assetType, `-${destoryAmount}`);
      }
    }
    this.__setAccountAsset(magic, genesisAccount.address, assetType, totalRewards.toString());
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
