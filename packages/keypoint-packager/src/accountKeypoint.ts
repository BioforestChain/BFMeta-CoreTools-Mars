import * as fs from "node:fs";
import * as v8 from "node:v8";
import { Inject, Injectable, ModuleStroge, Resolve, cacheGetter } from "@bfchain/util";
import {
  MEMORY_FLAG,
  ACCOUNT_MEMORY_STORAGE_KEYS,
  KEYPOINT_PACKAGER_INJECT_ARGS,
} from "./constants";
import { FileHelper } from "./fileHelper";
import { MemoryStorage } from "./storage";
import { FROZEN_REASON } from "@bfchain/core";

@Injectable()
export class AccountKeypoint {
  @Inject(FileHelper)
  private __fileHelper!: FileHelper;
  constructor(
    @Inject(KEYPOINT_PACKAGER_INJECT_ARGS.logger)
    private __logger: BFChainCoreTools.KeypointPackager.Logger,
    @Inject(KEYPOINT_PACKAGER_INJECT_ARGS.checkpointRootPath)
    private __checkpointRootPath: string,
  ) {}

  static from(
    args: {
      logger: BFChainCoreTools.KeypointPackager.Logger;
      checkpointRootPath: string;
    },
    moduleMap = new ModuleStroge(),
  ) {
    return Resolve(
      AccountKeypoint,
      moduleMap.installMask(
        new ModuleStroge([
          [KEYPOINT_PACKAGER_INJECT_ARGS.logger, args.logger],
          [KEYPOINT_PACKAGER_INJECT_ARGS.checkpointRootPath, args.checkpointRootPath],
        ]),
      ),
    );
  }

  private __memoryStorage = new MemoryStorage<{
    [ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_GENERATOR_MAP]: Map<
      string,
      BFChainCoreTools.KeypointPackager.Accounts.AccountInfoModel
    >;
    [ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_SHARE_HOLDER_MAP]: Map<
      string,
      BFChainCoreTools.KeypointPackager.Accounts.AccountInfoModel
    >;
    [ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_INFOS]: BFChainCoreTools.KeypointPackager.Accounts.AccountsInfosModel;
    [ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_FROZEN_ASSETS]: BFChainCoreTools.KeypointPackager.Accounts.AccountsFrozenAssetsModel;
    [ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_DELETED_FROZEN_ASSETS]: BFChainCoreTools.KeypointPackager.Accounts.DeletedFrozenAssetsModel;
    [ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_GIFT_FROZEN_ASSETS_MAP]: Map<
      /**frozenId:assetType */
      string,
      BFChainCoreTools.KeypointPackager.Accounts.FrozenAssetModel
    >;
    [ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_TRUST_FROZEN_ASSETS_MAP]: Map<
      /**frozenId:assetType */
      string,
      BFChainCoreTools.KeypointPackager.Accounts.FrozenAssetModel
    >;
    [ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ENTITY_FROZEN_ASSETS_MAP]: Map<
      /**frozenId:assetType */
      string,
      BFChainCoreTools.KeypointPackager.Accounts.FrozenAssetModel
    >;
    [ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_EXCHANGE_FROZEN_ASSETS_MAP]: Map<
      /**frozenId:assetType */
      string,
      BFChainCoreTools.KeypointPackager.Accounts.FrozenAssetModel
    >;
    [ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_STAKE_ASSETS]: BFChainCoreTools.KeypointPackager.Accounts.AccountStakeAssetsModel;
  }>(this.__fileHelper);

  /**
   * 初始化存储对象
   *
   */
  initMemoryStorage() {
    const memoryStorage = this.__memoryStorage;
    memoryStorage.initMemory(ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_GENERATOR_MAP, new Map());
    memoryStorage.initMemory(ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_SHARE_HOLDER_MAP, new Map());
    memoryStorage.initMemory(ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_INFOS, {});
    memoryStorage.initInactiveMemory(ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_INFOS, {});

    memoryStorage.initMemory(ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_FROZEN_ASSETS, {
      limited: {},
      unlimited: {},
    });
    memoryStorage.initInactiveMemory(ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_FROZEN_ASSETS, {
      limited: {},
      unlimited: {},
    });

    memoryStorage.initMemory(ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_DELETED_FROZEN_ASSETS, {});
    memoryStorage.initMemory(ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_GIFT_FROZEN_ASSETS_MAP, new Map());
    memoryStorage.initMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_TRUST_FROZEN_ASSETS_MAP,
      new Map(),
    );

    memoryStorage.initMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ENTITY_FROZEN_ASSETS_MAP,
      new Map(),
    );
    memoryStorage.initMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_EXCHANGE_FROZEN_ASSETS_MAP,
      new Map(),
    );

    memoryStorage.initMemory(ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_STAKE_ASSETS, {});

    this.__logger.debug(`Init account memory storage`);
  }

  @cacheGetter
  get getMemory() {
    return this.__memoryStorage.getMemory.bind(this.__memoryStorage);
  }

  @cacheGetter
  get getInactiveMemory() {
    return this.__memoryStorage.getInactiveMemory.bind(this.__memoryStorage);
  }

  @cacheGetter
  get backup() {
    return this.__memoryStorage.backup.bind(this.__memoryStorage);
  }

  @cacheGetter
  get backupInactiveMemory() {
    return this.__memoryStorage.backupInactiveMemory.bind(this.__memoryStorage);
  }

  setAccountsFrozenAssets(
    value: BFChainCoreTools.KeypointPackager.Accounts.AccountsFrozenAssetsModel,
  ) {
    this.__memoryStorage.setMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_FROZEN_ASSETS,
      value,
    );
  }

  setDeletedFrozenAssets(
    value: BFChainCoreTools.KeypointPackager.Accounts.DeletedFrozenAssetsModel,
  ) {
    this.__memoryStorage.setMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_DELETED_FROZEN_ASSETS,
      value,
    );
  }

  private __getCheckpointPath(checkpointName: string) {
    return `${this.__checkpointRootPath}/${checkpointName}`;
  }

  private __getCheckpointPaths(checkpointPath: string) {
    const allFiles = fs.readdirSync(checkpointPath);
    const memInfoFilePaths: string[] = [];
    for (const file of allFiles) {
      const includeMemInfo = file.includes(MEMORY_FLAG.MEMINFO);
      if (includeMemInfo) {
        memInfoFilePaths[memInfoFilePaths.length] = `${checkpointPath}/${file}`;
      }
    }
    return {
      memInfoFilePaths,
    };
  }

  getFrozenAssetMapKey(frozenId: string, assetType: string) {
    return `${frozenId}:${assetType}`;
  }

  storeFrozenAssetsMap(frozenAsset: BFChainCoreTools.KeypointPackager.Accounts.FrozenAssetModel) {
    const memoryStorage = this.__memoryStorage;
    const { frozenId, assetType } = frozenAsset;
    switch (frozenAsset.frozenReason) {
      case FROZEN_REASON.GIFT: {
        const giftFrozenAssetsMap = memoryStorage.getMemory(
          ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_GIFT_FROZEN_ASSETS_MAP,
        );
        giftFrozenAssetsMap.set(this.getFrozenAssetMapKey(frozenId, assetType), frozenAsset);
        break;
      }
      case FROZEN_REASON.TRUST: {
        const trustFrozenAssetsMap = memoryStorage.getMemory(
          ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_TRUST_FROZEN_ASSETS_MAP,
        );
        trustFrozenAssetsMap.set(this.getFrozenAssetMapKey(frozenId, assetType), frozenAsset);
        break;
      }
      case FROZEN_REASON.ENTITY: {
        const entityFrozenAssetsMap = memoryStorage.getMemory(
          ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ENTITY_FROZEN_ASSETS_MAP,
        );
        entityFrozenAssetsMap.set(this.getFrozenAssetMapKey(frozenId, assetType), frozenAsset);
        break;
      }
      case FROZEN_REASON.EXCHANGE: {
        const exchangeFrozenAssetsMap = memoryStorage.getMemory(
          ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_EXCHANGE_FROZEN_ASSETS_MAP,
        );
        exchangeFrozenAssetsMap.set(this.getFrozenAssetMapKey(frozenId, assetType), frozenAsset);
        break;
      }
      default:
        break;
    }
  }

  deleteFrozenAssetsMap(frozenId: string, frozenReason: FROZEN_REASON, assetType: string) {
    const memoryStorage = this.__memoryStorage;
    switch (frozenReason) {
      case FROZEN_REASON.GIFT: {
        const giftFrozenAssetsMap = memoryStorage.getMemory(
          ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_GIFT_FROZEN_ASSETS_MAP,
        );
        giftFrozenAssetsMap.delete(this.getFrozenAssetMapKey(frozenId, assetType));
        break;
      }
      case FROZEN_REASON.TRUST: {
        const trustFrozenAssetsMap = memoryStorage.getMemory(
          ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_TRUST_FROZEN_ASSETS_MAP,
        );
        trustFrozenAssetsMap.delete(this.getFrozenAssetMapKey(frozenId, assetType));
        break;
      }
      case FROZEN_REASON.ENTITY: {
        const entityFrozenAssetsMap = memoryStorage.getMemory(
          ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ENTITY_FROZEN_ASSETS_MAP,
        );
        entityFrozenAssetsMap.delete(this.getFrozenAssetMapKey(frozenId, assetType));
        break;
      }
      case FROZEN_REASON.EXCHANGE: {
        const exchangeFrozenAssetsMap = memoryStorage.getMemory(
          ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_EXCHANGE_FROZEN_ASSETS_MAP,
        );
        exchangeFrozenAssetsMap.delete(this.getFrozenAssetMapKey(frozenId, assetType));
        break;
      }
      default:
        break;
    }
  }

  private __restoreFrozenAssetsMap(
    frozenAssets: BFChainCoreTools.KeypointPackager.Accounts.TransactionFrozenAssetModel,
  ) {
    for (const frozenId in frozenAssets) {
      const typeFrozenAsset = frozenAssets[frozenId];
      for (const assetType in typeFrozenAsset) {
        this.storeFrozenAssetsMap(typeFrozenAsset[assetType]);
      }
    }
  }

  storeAccountInfo(accountInfo: BFChainCoreTools.KeypointPackager.Accounts.AccountInfoModel) {
    const memoryStorage = this.__memoryStorage;
    const accountsInfos = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_INFOS,
    );
    const { address } = accountInfo;
    accountsInfos[address] = accountInfo;
    if (accountInfo.numberOfForgeEntities > 0) {
      const generatorMap = memoryStorage.getMemory(
        ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_GENERATOR_MAP,
      );
      generatorMap.set(address, accountInfo);
    }
    if (accountInfo.numberOfShareEntities > 0) {
      const shareHolderMap = memoryStorage.getMemory(
        ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_SHARE_HOLDER_MAP,
      );
      shareHolderMap.set(address, accountInfo);
    }
  }

  private __restoreCheckPointWithSkiper(
    options: BFChainCoreTools.KeypointPackager.RestoreCheckPointOptions,
    skiper: (address: string) => boolean,
  ) {
    const logger = this.__logger;
    const fileHelper = this.__fileHelper;
    const memoryStorage = this.__memoryStorage;
    const { dirName, inactiveDirName, lastBlockHeight } = options;
    const __path = this.__getCheckpointPath(dirName);
    // 1 读取所有的meminfo的文件名
    const { memInfoFilePaths } = this.__getCheckpointPaths(__path);
    // 2 读取所有备份信息内存.
    // 读取时加入 判断 inactive_memInfo 是否存在。存在需要恢复。
    const __generatorMap = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_GENERATOR_MAP,
    );
    const __shareHolderMap = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_SHARE_HOLDER_MAP,
    );
    const __accountsInfos = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_INFOS,
    );
    const __accountsFrozenAssets = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_FROZEN_ASSETS,
    );
    const __deletedFrozenAssets = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_DELETED_FROZEN_ASSETS,
    );
    const __accountsStakeAssets = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_STAKE_ASSETS,
    );

    let numberOfAccountInfo = 0;
    const restoreActiveData = (filePath: string) => {
      logger.debug(`开始读取 ${filePath}`);
      const buf = fileHelper.readFileFromPath(filePath);
      const __backup: {
        memInfo_accountsInfos: BFChainCoreTools.KeypointPackager.Accounts.AccountsInfosModel;
        memInfo_accountsFrozenAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountsFrozenAssetsModel;
        memInfo_deletedFrozenAssets: BFChainCoreTools.KeypointPackager.Accounts.DeletedFrozenAssetsModel;
        memInfo_accountsStakeAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountStakeAssetsModel;
      } = (v8 as any).deserialize(buf);
      const {
        memInfo_accountsInfos,
        memInfo_accountsFrozenAssets,
        memInfo_deletedFrozenAssets,
        memInfo_accountsStakeAssets,
      } = __backup;

      for (const address in memInfo_accountsInfos) {
        if (skiper(address)) {
          continue;
        }
        const accountInfo = memInfo_accountsInfos[address];
        if (accountInfo.numberOfForgeEntities > 0) {
          __generatorMap.set(address, accountInfo);
        }
        if (accountInfo.numberOfShareEntities > 0) {
          __shareHolderMap.set(address, accountInfo);
        }
        __accountsInfos[address] = accountInfo;
        numberOfAccountInfo++;
      }

      const limitedFrozenAsset = memInfo_accountsFrozenAssets.limited;
      for (const address in limitedFrozenAsset) {
        if (skiper(address)) {
          continue;
        }
        const frozenAssets = limitedFrozenAsset[address];
        this.__restoreFrozenAssetsMap(frozenAssets);
        __accountsFrozenAssets.limited[address] = frozenAssets;
      }
      const unlimitedFrozenAsset = memInfo_accountsFrozenAssets.unlimited;
      for (const address in unlimitedFrozenAsset) {
        if (skiper(address)) {
          continue;
        }
        const frozenAssets = unlimitedFrozenAsset[address];
        this.__restoreFrozenAssetsMap(frozenAssets);
        __accountsFrozenAssets.unlimited[address] = frozenAssets;
      }
      for (const address in memInfo_deletedFrozenAssets) {
        if (skiper(address)) {
          continue;
        }
        __deletedFrozenAssets[address] = memInfo_deletedFrozenAssets[address];
      }
      for (const address in memInfo_accountsStakeAssets) {
        if (skiper(address)) {
          continue;
        }
        __accountsStakeAssets[address] = memInfo_accountsStakeAssets[address];
      }

      logger.debug(`读取 ${filePath} 完成`);
    };
    for (const memInfoFilePath of memInfoFilePaths) {
      restoreActiveData(memInfoFilePath);
    }

    const __inactiveAccountsInfos = memoryStorage.getInactiveMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_INFOS,
    );
    const __inactiveAccountsFrozenAssets = memoryStorage.getInactiveMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_FROZEN_ASSETS,
    );

    const restoreInactiveData = (filePath: string) => {
      logger.debug(`开始读取 ${filePath}`);
      const buf = fileHelper.readFileFromPath(filePath);
      const __inactiveBackup: {
        memInfo_accountsInfos: BFChainCoreTools.KeypointPackager.Accounts.AccountsInfosModel;
        memInfo_accountsFrozenAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountsFrozenAssetsModel;
      } = (v8 as any).deserialize(buf);
      const { memInfo_accountsInfos, memInfo_accountsFrozenAssets } = __inactiveBackup;

      for (const address in memInfo_accountsInfos) {
        if (__accountsInfos[address] || skiper(address)) {
          continue;
        }
        const accountInfo = memInfo_accountsInfos[address];
        if (accountInfo.numberOfForgeEntities > 0) {
          __generatorMap.set(address, accountInfo);
        }
        if (accountInfo.numberOfShareEntities > 0) {
          __shareHolderMap.set(address, accountInfo);
        }
        __inactiveAccountsInfos[address] = accountInfo;
        numberOfAccountInfo++;
      }

      const limitedFrozenAsset = memInfo_accountsFrozenAssets.limited;
      for (const address in limitedFrozenAsset) {
        if (__accountsFrozenAssets.limited[address] || skiper(address)) {
          continue;
        }
        const frozenAssets = limitedFrozenAsset[address];
        this.__restoreFrozenAssetsMap(frozenAssets);
        __inactiveAccountsFrozenAssets.limited[address] = limitedFrozenAsset[address];
      }
      const unlimitedFrozenAsset = memInfo_accountsFrozenAssets.unlimited;
      for (const address in unlimitedFrozenAsset) {
        if (__accountsFrozenAssets.unlimited[address] || skiper(address)) {
          continue;
        }
        const frozenAssets = unlimitedFrozenAsset[address];
        this.__restoreFrozenAssetsMap(frozenAssets);
        __inactiveAccountsFrozenAssets.unlimited[address] = frozenAssets;
      }

      logger.debug(`读取 ${filePath} 完成`);
    };
    // 如果存在新版的不活跃数据则恢复
    if (inactiveDirName) {
      const __inactivePath = this.__getCheckpointPath(inactiveDirName);
      if (fs.existsSync(__inactivePath)) {
        const inactiveFileNames = fs.readdirSync(__inactivePath);
        const inactiveFilePaths = inactiveFileNames
          .filter((file) => file.includes(MEMORY_FLAG.MEMINFO))
          .map((file) => `${__inactivePath}/${file}`);
        for (const inactiveFilePath of inactiveFilePaths) {
          restoreInactiveData(inactiveFilePath);
        }
      }
    }

    logger.debug(`memInfo_Accounts: ${numberOfAccountInfo}`);
    logger.debug(`读取检查点完成 lastBlockHeight ${lastBlockHeight}`);
  }

  private __restoreCheckPointWithoutSkiper(
    options: BFChainCoreTools.KeypointPackager.RestoreCheckPointOptions,
  ) {
    const logger = this.__logger;
    const fileHelper = this.__fileHelper;
    const memoryStorage = this.__memoryStorage;
    const { dirName, inactiveDirName, lastBlockHeight } = options;
    const __path = this.__getCheckpointPath(dirName);
    // 1 读取所有的meminfo的文件名
    const { memInfoFilePaths } = this.__getCheckpointPaths(__path);

    // 2 读取所有备份信息内存.
    // 读取时加入 判断 inactive_memInfo 是否存在。存在需要恢复。
    const __generatorMap = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_GENERATOR_MAP,
    );
    const __shareHolderMap = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_SHARE_HOLDER_MAP,
    );
    const __accountsInfos = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_INFOS,
    );
    const __accountsFrozenAssets = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_FROZEN_ASSETS,
    );
    const __deletedFrozenAssets = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_DELETED_FROZEN_ASSETS,
    );
    const __accountsStakeAssets = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_STAKE_ASSETS,
    );
    let numberOfAccountInfo = 0;
    const resotreActiveData = (filePath: string) => {
      logger.debug(`开始读取 ${filePath}`);
      const buf = fileHelper.readFileFromPath(filePath);
      const __backup: {
        memInfo_accountsInfos: BFChainCoreTools.KeypointPackager.Accounts.AccountsInfosModel;
        memInfo_accountsFrozenAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountsFrozenAssetsModel;
        memInfo_deletedFrozenAssets: BFChainCoreTools.KeypointPackager.Accounts.DeletedFrozenAssetsModel;
        memInfo_accountsStakeAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountStakeAssetsModel;
      } = (v8 as any).deserialize(buf);
      const {
        memInfo_accountsInfos,
        memInfo_accountsFrozenAssets,
        memInfo_deletedFrozenAssets,
        memInfo_accountsStakeAssets,
      } = __backup;

      for (const address in memInfo_accountsInfos) {
        const accountInfo = memInfo_accountsInfos[address];
        if (accountInfo.numberOfForgeEntities > 0) {
          __generatorMap.set(address, accountInfo);
        }
        if (accountInfo.numberOfShareEntities > 0) {
          __shareHolderMap.set(address, accountInfo);
        }
        __accountsInfos[address] = accountInfo;
        numberOfAccountInfo++;
      }
      const limitedFrozenAsset = memInfo_accountsFrozenAssets.limited;
      for (const address in limitedFrozenAsset) {
        const frozenAssets = limitedFrozenAsset[address];
        this.__restoreFrozenAssetsMap(frozenAssets);
        __accountsFrozenAssets.limited[address] = frozenAssets;
      }
      const unlimitedFrozenAsset = memInfo_accountsFrozenAssets.unlimited;
      for (const address in unlimitedFrozenAsset) {
        const frozenAssets = unlimitedFrozenAsset[address];
        this.__restoreFrozenAssetsMap(frozenAssets);
        __accountsFrozenAssets.unlimited[address] = frozenAssets;
      }
      for (const address in memInfo_deletedFrozenAssets) {
        __deletedFrozenAssets[address] = memInfo_deletedFrozenAssets[address];
      }
      for (const address in memInfo_accountsStakeAssets) {
        __accountsStakeAssets[address] = memInfo_accountsStakeAssets[address];
      }

      logger.debug(`读取 ${filePath} 完成`);
    };
    for (const memInfoFilePath of memInfoFilePaths) {
      resotreActiveData(memInfoFilePath);
    }

    const __inactiveAccountsInfos = memoryStorage.getInactiveMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_INFOS,
    );
    const __inactiveAccountsFrozenAssets = memoryStorage.getInactiveMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_FROZEN_ASSETS,
    );

    const restoreInactiveData = (filePath: string) => {
      logger.debug(`开始读取 ${filePath}`);
      const buf = fileHelper.readFileFromPath(filePath);
      const __inactiveBackup: {
        memInfo_accountsInfos: BFChainCoreTools.KeypointPackager.Accounts.AccountsInfosModel;
        memInfo_accountsFrozenAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountsFrozenAssetsModel;
      } = (v8 as any).deserialize(buf);
      const { memInfo_accountsInfos, memInfo_accountsFrozenAssets } = __inactiveBackup;

      for (const address in memInfo_accountsInfos) {
        if (__accountsInfos[address]) {
          continue;
        }
        __inactiveAccountsInfos[address] = memInfo_accountsInfos[address];
        numberOfAccountInfo++;
      }

      const limitedFrozenAsset = memInfo_accountsFrozenAssets.limited;
      for (const address in limitedFrozenAsset) {
        if (__accountsFrozenAssets.limited[address]) {
          continue;
        }
        const frozenAssets = limitedFrozenAsset[address];
        this.__restoreFrozenAssetsMap(frozenAssets);
        __inactiveAccountsFrozenAssets.limited[address] = frozenAssets;
      }
      const unlimitedFrozenAsset = memInfo_accountsFrozenAssets.unlimited;
      for (const address in unlimitedFrozenAsset) {
        if (__accountsFrozenAssets.unlimited[address]) {
          continue;
        }
        const frozenAssets = unlimitedFrozenAsset[address];
        this.__restoreFrozenAssetsMap(frozenAssets);
        __inactiveAccountsFrozenAssets.unlimited[address] = frozenAssets;
      }

      logger.debug(`读取 ${filePath} 完成`);
    };
    // 如果存在新版的不活跃数据则恢复
    if (inactiveDirName) {
      const __inactivePath = this.__getCheckpointPath(inactiveDirName);
      if (fs.existsSync(__inactivePath)) {
        const inactiveFileNames = fs.readdirSync(__inactivePath);
        const inactiveFilePaths = inactiveFileNames
          .filter((file) => file.includes(MEMORY_FLAG.MEMINFO))
          .map((file) => `${__inactivePath}/${file}`);
        for (const inactiveFilePath of inactiveFilePaths) {
          restoreInactiveData(inactiveFilePath);
        }
      }
    }

    logger.debug(`memInfo_Accounts: ${numberOfAccountInfo}, lastBlockHeight ${lastBlockHeight}`);
  }

  /**
   * 从文件中读取关键检查点
   *
   * @param options
   * @param skiper
   */
  restoreCheckPoint(
    options: BFChainCoreTools.KeypointPackager.RestoreCheckPointOptions,
    skiper?: (address: string) => boolean,
  ) {
    if (skiper) {
      this.__restoreCheckPointWithSkiper(options, skiper);
    } else {
      this.__restoreCheckPointWithoutSkiper(options);
    }
  }
}
