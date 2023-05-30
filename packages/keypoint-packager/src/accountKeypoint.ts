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
    [ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_DELEGATE_MAP]: Map<
      string,
      BFChainCoreTools.KeypointPackager.Accounts.AccountInfoModel
    >;
    [ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_NEW_DELEGATE_MAP]: Map<
      string,
      BFChainCoreTools.KeypointPackager.Accounts.AccountInfoModel
    >;
    [ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ORDINARY_ACCOUNTS_INFO]: BFChainCoreTools.KeypointPackager.Accounts.OrdinaryAccountsInfoModel;
    [ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_DELEGATE_ACCOUNTS_INFO]: BFChainCoreTools.KeypointPackager.Accounts.DelegateAccountsInfoModel;
    [ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_ASSETS]: BFChainCoreTools.KeypointPackager.Accounts.AccountsAssetsModel;
    [ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_FROZEN_ASSETS]: BFChainCoreTools.KeypointPackager.Accounts.AccountsFrozenAssetsModel;
    [ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_DELETED_FROZEN_ASSETS]: BFChainCoreTools.KeypointPackager.Accounts.DeletedFrozenAssetsModel;
  }>(this.__fileHelper);

  /**
   * 初始化存储对象
   *
   */
  initMemoryStorage() {
    const memoryStorage = this.__memoryStorage;
    memoryStorage.initMemory(ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_DELEGATE_MAP, new Map());
    memoryStorage.initMemory(ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_DELEGATE_ACCOUNTS_INFO, []);
    memoryStorage.initMemory(ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_NEW_DELEGATE_MAP, new Map());
    memoryStorage.initMemory(ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ORDINARY_ACCOUNTS_INFO, {});
    memoryStorage.initInactiveMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ORDINARY_ACCOUNTS_INFO,
      {},
    );

    memoryStorage.initMemory(ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_ASSETS, {});
    memoryStorage.initInactiveMemory(ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_ASSETS, {});

    memoryStorage.initMemory(ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_FROZEN_ASSETS, {
      limited: {},
      unlimited: {},
    });
    memoryStorage.initInactiveMemory(ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_FROZEN_ASSETS, {
      limited: {},
      unlimited: {},
    });

    memoryStorage.initMemory(ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_DELETED_FROZEN_ASSETS, {});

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

  setDelegateAccountsInfo(
    value: BFChainCoreTools.KeypointPackager.Accounts.DelegateAccountsInfoModel,
  ) {
    this.__memoryStorage.setMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_DELEGATE_ACCOUNTS_INFO,
      value,
    );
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
    const uselessMemInfoFilePaths: string[] = [];
    for (const file of allFiles) {
      const includeUseless = file.includes(MEMORY_FLAG.USELESS);
      const includeMemInfo = file.includes(MEMORY_FLAG.MEMINFO);
      if (includeUseless && includeMemInfo) {
        uselessMemInfoFilePaths[uselessMemInfoFilePaths.length] = `${checkpointPath}/${file}`;
      } else if (!includeUseless && includeMemInfo) {
        memInfoFilePaths[memInfoFilePaths.length] = `${checkpointPath}/${file}`;
      }
    }
    return {
      memInfoFilePaths,
      uselessMemInfoFilePaths,
    };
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
    const { memInfoFilePaths, uselessMemInfoFilePaths } = this.__getCheckpointPaths(__path);
    // 2 读取所有备份信息内存.
    // 读取时加入 判断 inactive_memInfo 是否存在。存在需要恢复。
    const __delegateMap = memoryStorage.getMemory(ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_DELEGATE_MAP);
    const __newDelegateMap = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_NEW_DELEGATE_MAP,
    );
    const __ordinaryAccountsInfo = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ORDINARY_ACCOUNTS_INFO,
    );
    const __delegateAccountsInfo = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_DELEGATE_ACCOUNTS_INFO,
    );
    const __accountsAssets = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_ASSETS,
    );
    const __accountsFrozenAssets = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_FROZEN_ASSETS,
    );
    const __deletedFrozenAssets = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_DELETED_FROZEN_ASSETS,
    );
    let numberOfAccountInfo = 0;
    let numberOfAccountAsset = 0;
    const restoreActiveData = (filePath: string) => {
      logger.debug(`开始读取 ${filePath}`);
      const buf = fileHelper.readFileFromPath(filePath);
      const __backup: {
        memInfo_accountsInfo?: BFChainCoreTools.KeypointPackager.Accounts.OrdinaryAccountsInfoModel;
        memInfo_ordinaryAccountsInfo: BFChainCoreTools.KeypointPackager.Accounts.OrdinaryAccountsInfoModel;
        memInfo_delegateAccountsInfo: BFChainCoreTools.KeypointPackager.Accounts.DelegateAccountsInfoModel;
        memInfo_accountsAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountsAssetsModel;
        memInfo_accountsFrozenAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountsFrozenAssetsModel;
        memInfo_deletedFrozenAssets: BFChainCoreTools.KeypointPackager.Accounts.DeletedFrozenAssetsModel;
      } = (v8 as any).deserialize(buf);
      const {
        memInfo_ordinaryAccountsInfo,
        memInfo_delegateAccountsInfo,
        memInfo_accountsAssets,
        memInfo_accountsFrozenAssets,
        memInfo_deletedFrozenAssets,
      } = __backup;

      for (const delegateAccountInfo of memInfo_delegateAccountsInfo) {
        const { address, missedblocks, producedblocks } = delegateAccountInfo;
        if (skiper(address)) {
          continue;
        }
        __delegateMap.set(address, delegateAccountInfo);
        __delegateAccountsInfo.push(delegateAccountInfo);
        if (missedblocks === 0 && producedblocks === 0) {
          __newDelegateMap.set(address, delegateAccountInfo);
        }
        numberOfAccountInfo++;
      }

      for (const address in memInfo_ordinaryAccountsInfo) {
        if (__delegateMap.has(address)) {
          throw new Error(`Checkpoint error`);
        }
        if (!skiper(address)) {
          __ordinaryAccountsInfo[address] = memInfo_ordinaryAccountsInfo[address];
          numberOfAccountInfo++;
        }
      }

      for (const address in memInfo_accountsAssets) {
        if (!skiper(address)) {
          __accountsAssets[address] = memInfo_accountsAssets[address];
          numberOfAccountAsset++;
        }
      }

      const limitedFrozenAsset = memInfo_accountsFrozenAssets.limited;
      for (const address in limitedFrozenAsset) {
        if (!skiper(address)) {
          __accountsFrozenAssets.limited[address] = limitedFrozenAsset[address];
        }
      }
      const unlimitedFrozenAsset = memInfo_accountsFrozenAssets.unlimited;
      for (const address in unlimitedFrozenAsset) {
        if (!skiper(address)) {
          __accountsFrozenAssets.unlimited[address] = unlimitedFrozenAsset[address];
        }
      }

      for (const address in memInfo_deletedFrozenAssets) {
        if (!skiper(address)) {
          __deletedFrozenAssets[address] = memInfo_deletedFrozenAssets[address];
        }
      }

      logger.debug(`读取 ${filePath} 完成`);
    };
    for (const memInfoFilePath of memInfoFilePaths) {
      restoreActiveData(memInfoFilePath);
    }

    const __inactiveOrdinaryAccountsInfo = memoryStorage.getInactiveMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ORDINARY_ACCOUNTS_INFO,
    );
    const __inactiveAccountsAssets = memoryStorage.getInactiveMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_ASSETS,
    );
    const __inactiveAccountsFrozenAssets = memoryStorage.getInactiveMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_FROZEN_ASSETS,
    );

    const restoreInactiveData = (filePath: string) => {
      logger.debug(`开始读取 ${filePath}`);
      const buf = fileHelper.readFileFromPath(filePath);
      const __inactiveBackup: {
        memInfo_ordinaryAccountsInfo: BFChainCoreTools.KeypointPackager.Accounts.OrdinaryAccountsInfoModel;
        memInfo_accountsAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountsAssetsModel;
        memInfo_accountsFrozenAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountsFrozenAssetsModel;
      } = (v8 as any).deserialize(buf);
      const { memInfo_ordinaryAccountsInfo, memInfo_accountsAssets, memInfo_accountsFrozenAssets } =
        __inactiveBackup;
      for (const address in memInfo_ordinaryAccountsInfo) {
        if (__ordinaryAccountsInfo[address] || __delegateMap.has(address)) {
          continue;
        }
        if (!skiper(address)) {
          __inactiveOrdinaryAccountsInfo[address] = memInfo_ordinaryAccountsInfo[address];
          numberOfAccountInfo++;
        }
      }

      for (const address in memInfo_accountsAssets) {
        if (__accountsAssets[address]) {
          continue;
        }
        if (!skiper(address)) {
          __inactiveAccountsAssets[address] = memInfo_accountsAssets[address];
          numberOfAccountAsset++;
        }
      }

      const limitedFrozenAsset = memInfo_accountsFrozenAssets.limited;
      for (const address in limitedFrozenAsset) {
        if (__accountsFrozenAssets.limited[address]) {
          continue;
        }
        if (!skiper(address)) {
          __inactiveAccountsFrozenAssets.limited[address] = limitedFrozenAsset[address];
        }
      }
      const unlimitedFrozenAsset = memInfo_accountsFrozenAssets.unlimited;
      for (const address in unlimitedFrozenAsset) {
        if (__accountsFrozenAssets.unlimited[address]) {
          continue;
        }
        if (!skiper(address)) {
          __inactiveAccountsFrozenAssets.unlimited[address] = unlimitedFrozenAsset[address];
        }
      }

      logger.debug(`读取 ${filePath} 完成`);
    };
    // 如果存在旧版的不活跃数据则恢复
    for (const uselessMemInfoFilePath of uselessMemInfoFilePaths) {
      restoreInactiveData(uselessMemInfoFilePath);
    }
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

    logger.debug(
      `memInfo_Accounts: ${numberOfAccountInfo}, memInfo_accountsAssets: ${numberOfAccountAsset}`,
    );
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
    const { memInfoFilePaths, uselessMemInfoFilePaths } = this.__getCheckpointPaths(__path);

    // 2 读取所有备份信息内存.
    // 读取时加入 判断 inactive_memInfo 是否存在。存在需要恢复。
    const __delegateMap = memoryStorage.getMemory(ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_DELEGATE_MAP);
    const __newDelegateMap = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_NEW_DELEGATE_MAP,
    );
    const __ordinaryAccountsInfo = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ORDINARY_ACCOUNTS_INFO,
    );
    const __delegateAccountsInfo = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_DELEGATE_ACCOUNTS_INFO,
    );
    const __accountsAssets = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_ASSETS,
    );
    const __accountsFrozenAssets = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_FROZEN_ASSETS,
    );
    const __deletedFrozenAssets = memoryStorage.getMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_DELETED_FROZEN_ASSETS,
    );
    let numberOfAccountInfo = 0;
    let numberOfAccountAsset = 0;
    const resotreActiveData = (filePath: string) => {
      logger.debug(`开始读取 ${filePath}`);
      const buf = fileHelper.readFileFromPath(filePath);
      const __backup: {
        memInfo_accountsInfo?: BFChainCoreTools.KeypointPackager.Accounts.OrdinaryAccountsInfoModel;
        memInfo_ordinaryAccountsInfo: BFChainCoreTools.KeypointPackager.Accounts.OrdinaryAccountsInfoModel;
        memInfo_delegateAccountsInfo: BFChainCoreTools.KeypointPackager.Accounts.DelegateAccountsInfoModel;
        memInfo_accountsAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountsAssetsModel;
        memInfo_accountsFrozenAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountsFrozenAssetsModel;
        memInfo_deletedFrozenAssets: BFChainCoreTools.KeypointPackager.Accounts.DeletedFrozenAssetsModel;
      } = (v8 as any).deserialize(buf);
      const {
        memInfo_ordinaryAccountsInfo,
        memInfo_delegateAccountsInfo,
        memInfo_accountsAssets,
        memInfo_accountsFrozenAssets,
        memInfo_deletedFrozenAssets,
      } = __backup;

      for (const delegateAccountInfo of memInfo_delegateAccountsInfo) {
        const { address, missedblocks, producedblocks } = delegateAccountInfo;
        __delegateMap.set(address, delegateAccountInfo);
        __delegateAccountsInfo.push(delegateAccountInfo);
        if (missedblocks === 0 && producedblocks === 0) {
          __newDelegateMap.set(address, delegateAccountInfo);
        }
        numberOfAccountInfo++;
      }
      for (const address in memInfo_ordinaryAccountsInfo) {
        if (__delegateMap.has(address)) {
          throw new Error(`Checkpoint error`);
        }
        __ordinaryAccountsInfo[address] = memInfo_ordinaryAccountsInfo[address];
        numberOfAccountInfo++;
      }

      for (const address in memInfo_accountsAssets) {
        __accountsAssets[address] = memInfo_accountsAssets[address];
        numberOfAccountAsset++;
      }

      const limitedFrozenAsset = memInfo_accountsFrozenAssets.limited;
      for (const address in limitedFrozenAsset) {
        __accountsFrozenAssets.limited[address] = limitedFrozenAsset[address];
      }
      const unlimitedFrozenAsset = memInfo_accountsFrozenAssets.unlimited;
      for (const address in unlimitedFrozenAsset) {
        __accountsFrozenAssets.unlimited[address] = unlimitedFrozenAsset[address];
      }

      for (const address in memInfo_deletedFrozenAssets) {
        __deletedFrozenAssets[address] = memInfo_deletedFrozenAssets[address];
      }

      logger.debug(`读取 ${filePath} 完成`);
    };
    for (const memInfoFilePath of memInfoFilePaths) {
      resotreActiveData(memInfoFilePath);
    }

    const __inactiveOrdinaryAccountsInfo = memoryStorage.getInactiveMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ORDINARY_ACCOUNTS_INFO,
    );
    const __inactiveAccountsAssets = memoryStorage.getInactiveMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_ASSETS,
    );
    const __inactiveAccountsFrozenAssets = memoryStorage.getInactiveMemory(
      ACCOUNT_MEMORY_STORAGE_KEYS.MEMINFO_ACCOUNTS_FROZEN_ASSETS,
    );

    const restoreInactiveData = (filePath: string) => {
      logger.debug(`开始读取 ${filePath}`);
      const buf = fileHelper.readFileFromPath(filePath);
      const __inactiveBackup: {
        memInfo_ordinaryAccountsInfo: BFChainCoreTools.KeypointPackager.Accounts.OrdinaryAccountsInfoModel;
        memInfo_accountsAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountsAssetsModel;
        memInfo_accountsFrozenAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountsFrozenAssetsModel;
      } = (v8 as any).deserialize(buf);
      const { memInfo_ordinaryAccountsInfo, memInfo_accountsAssets, memInfo_accountsFrozenAssets } =
        __inactiveBackup;
      for (const address in memInfo_ordinaryAccountsInfo) {
        if (__ordinaryAccountsInfo[address] || __delegateMap.has(address)) {
          continue;
        }
        __inactiveOrdinaryAccountsInfo[address] = memInfo_ordinaryAccountsInfo[address];
        numberOfAccountInfo++;
      }

      for (const address in memInfo_accountsAssets) {
        if (__accountsAssets[address]) {
          continue;
        }
        __inactiveAccountsAssets[address] = memInfo_accountsAssets[address];
        numberOfAccountAsset++;
      }

      const limitedFrozenAsset = memInfo_accountsFrozenAssets.limited;
      for (const address in limitedFrozenAsset) {
        if (__accountsFrozenAssets.limited[address]) {
          continue;
        }
        __inactiveAccountsFrozenAssets.limited[address] = limitedFrozenAsset[address];
      }
      const unlimitedFrozenAsset = memInfo_accountsFrozenAssets.unlimited;
      for (const address in unlimitedFrozenAsset) {
        if (__accountsFrozenAssets.unlimited[address]) {
          continue;
        }
        __inactiveAccountsFrozenAssets.unlimited[address] = unlimitedFrozenAsset[address];
      }

      logger.debug(`读取 ${filePath} 完成`);
    };
    // 如果存在旧版的不活跃数据则恢复
    for (const uselessMemInfoFilePath of uselessMemInfoFilePaths) {
      restoreInactiveData(uselessMemInfoFilePath);
    }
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

    logger.debug(
      `memInfo_Accounts: ${numberOfAccountInfo}, memInfo_accountsAssets: ${numberOfAccountAsset}, lastBlockHeight ${lastBlockHeight}`,
    );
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
