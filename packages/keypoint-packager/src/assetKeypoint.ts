import * as fs from "node:fs";
import * as v8 from "node:v8";
import { Inject, Injectable, ModuleStroge, Resolve, cacheGetter } from "@bfchain/util";
import { FileHelper } from "./fileHelper";
import { MemoryStorage } from "./storage";
import { ASSET_MEMORY_STORAGE_KEYS, KEYPOINT_PACKAGER_INJECT_ARGS, MEMORY_FLAG } from "./constants";

@Injectable()
export class AssetKeypoint {
  @Inject(FileHelper)
  private __fileHelper!: FileHelper;
  constructor(
    @Inject(KEYPOINT_PACKAGER_INJECT_ARGS.logger)
    private __logger: {
      debug: (message: any, data?: any) => void;
    },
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
      AssetKeypoint,
      moduleMap.installMask(
        new ModuleStroge([
          [KEYPOINT_PACKAGER_INJECT_ARGS.logger, args.logger],
          [KEYPOINT_PACKAGER_INJECT_ARGS.checkpointRootPath, args.checkpointRootPath],
        ]),
      ),
    );
  }

  private __memoryStorage = new MemoryStorage<{
    [ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_ASSET]: BFChainCoreTools.KeypointPackager.Assets.MemAssetsIndexesModel;
    [ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_DAPP]: BFChainCoreTools.KeypointPackager.Assets.MemDappsIndexesModel;
    [ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_LOCATIONNAME]: BFChainCoreTools.KeypointPackager.Assets.MemLocationNameIndexesModel;
    [ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_DISABLE_LOCATIONNAME]: BFChainCoreTools.KeypointPackager.Assets.MemDisableLocationNameModel;
    [ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_CURRENCY]: BFChainCoreTools.KeypointPackager.Assets.MemCurrencyModel;
    [ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_DISABLE_CURRENCY]: BFChainCoreTools.KeypointPackager.Assets.MemCurrencyModel;
    [ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_MAGIC]: BFChainCoreTools.KeypointPackager.Assets.MemMagicModel;
    [ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_CHAIN]: BFChainCoreTools.KeypointPackager.Assets.MemChainIndexesModel;
    [ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_VOTE]: BFChainCoreTools.KeypointPackager.Assets.MemVotesIndexesModel;
    [ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_USERNAME]: BFChainCoreTools.KeypointPackager.Assets.MemUsernameModel;
    [ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_ENTITY_FACTORY]: BFChainCoreTools.KeypointPackager.Assets.MemEntityFactoryIndexesModel;
    [ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_ENTITY]: BFChainCoreTools.KeypointPackager.Assets.MemEntityIndexesModel;
    [ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_DELETED_ENTITIES]: BFChainCoreTools.KeypointPackager.Assets.DeletedEntitiesModel;
    [ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_MIGRATE_CERTIFICATE]: BFChainCoreTools.KeypointPackager.Assets.MemMigrateCertificateModel;
    [ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_CERTIFICATE]: BFChainCoreTools.KeypointPackager.Assets.MemCertificateIndexesModel;
  }>(this.__fileHelper);

  initMemoryStorage() {
    const memoryStorage = this.__memoryStorage;
    memoryStorage.initMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_ASSET, {});
    memoryStorage.initInactiveMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_ASSET, {});
    memoryStorage.initMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_DAPP, {});
    memoryStorage.initInactiveMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_DAPP, {});
    memoryStorage.initMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_LOCATIONNAME, {});
    memoryStorage.initInactiveMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_LOCATIONNAME, {});
    memoryStorage.initMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_DISABLE_LOCATIONNAME, {});
    memoryStorage.initInactiveMemory(
      ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_DISABLE_LOCATIONNAME,
      {},
    );
    memoryStorage.initMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_CURRENCY, {});
    memoryStorage.initInactiveMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_CURRENCY, {});
    memoryStorage.initMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_DISABLE_CURRENCY, {});
    memoryStorage.initInactiveMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_DISABLE_CURRENCY, {});
    memoryStorage.initMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_MAGIC, {});
    memoryStorage.initInactiveMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_MAGIC, {});
    memoryStorage.initMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_CHAIN, {});
    memoryStorage.initInactiveMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_CHAIN, {});
    memoryStorage.initMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_VOTE, {});
    memoryStorage.initInactiveMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_VOTE, {});
    memoryStorage.initMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_USERNAME, {});
    memoryStorage.initInactiveMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_USERNAME, {});
    memoryStorage.initMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_ENTITY_FACTORY, {});
    memoryStorage.initInactiveMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_ENTITY_FACTORY, {});
    memoryStorage.initMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_ENTITY, {});
    memoryStorage.initInactiveMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_ENTITY, {});
    memoryStorage.initMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_DELETED_ENTITIES, {});
    memoryStorage.initInactiveMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_DELETED_ENTITIES, {});
    memoryStorage.initMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_MIGRATE_CERTIFICATE, {});
    memoryStorage.initInactiveMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_MIGRATE_CERTIFICATE, {});
    memoryStorage.initMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_CERTIFICATE, {});
    memoryStorage.initInactiveMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_CERTIFICATE, {});

    this.__logger.debug(`Init asset memory storage`);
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

  setEntity(value: BFChainCoreTools.KeypointPackager.Assets.MemEntityIndexesModel) {
    this.__memoryStorage.setMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_ENTITY, value);
  }

  setDeletedEntities(value: BFChainCoreTools.KeypointPackager.Assets.DeletedEntitiesModel) {
    this.__memoryStorage.setMemory(ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_DELETED_ENTITIES, value);
  }

  private __getCheckpointPath(checkpointName: string) {
    return `${this.__checkpointRootPath}/${checkpointName}`;
  }

  private __getCheckpointPaths(checkpointPath: string) {
    const allFiles = fs.readdirSync(checkpointPath);
    const memForTempFilePaths: string[] = [];
    const uselessMemForTempFilePaths: string[] = [];
    for (const file of allFiles) {
      const includeUseless = file.includes(MEMORY_FLAG.USELESS);
      const includeMemInfo = file.includes(MEMORY_FLAG.MEMFORTEMP);
      if (includeUseless && includeMemInfo) {
        uselessMemForTempFilePaths[uselessMemForTempFilePaths.length] = `${checkpointPath}/${file}`;
      } else if (!includeUseless && includeMemInfo) {
        memForTempFilePaths[memForTempFilePaths.length] = `${checkpointPath}/${file}`;
      }
    }
    return {
      memForTempFilePaths,
      uselessMemForTempFilePaths,
    };
  }

  /**
   * 恢复不活跃的 asset
   *
   * @param inactiveMemAsset
   */
  private __restoreInactiveMemAsset(
    inactiveMemAsset?: BFChainCoreTools.KeypointPackager.Assets.MemAssetsIndexesModel,
  ) {
    if (!inactiveMemAsset) {
      return;
    }
    const memAssetMemory = this.__memoryStorage.getInactiveMemory(
      ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_ASSET,
    );
    for (const magic in inactiveMemAsset) {
      const magicAssets = inactiveMemAsset[magic];
      for (const assetType in magicAssets) {
        if (!memAssetMemory[magic]) {
          memAssetMemory[magic] = {};
        }
        if (memAssetMemory[magic][assetType]) {
          continue;
        }
        memAssetMemory[magic][assetType] = magicAssets[assetType];
      }
    }
  }

  /**
   * 恢复不活跃的 dapp 信息
   *
   * @param inactiveMemDApp
   */
  private __restoreInactiveMemDApp(
    inactiveMemDApp?: BFChainCoreTools.KeypointPackager.Assets.MemDappsIndexesModel,
  ) {
    if (!inactiveMemDApp) {
      return;
    }
    const memDAppMemory = this.__memoryStorage.getInactiveMemory(
      ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_DAPP,
    );
    for (const magic in inactiveMemDApp) {
      const magicDapps = inactiveMemDApp[magic];
      for (const dappid in magicDapps) {
        if (!memDAppMemory[magic]) {
          memDAppMemory[magic] = {};
        }
        if (memDAppMemory[magic][dappid]) {
          continue;
        }
        memDAppMemory[magic][dappid] = magicDapps[dappid];
      }
    }
  }

  /**
   * 恢复不活跃的 assetType/chainName
   *
   * @param inactiveMemCurrency
   */
  private __restoreInactiveMemCurrency(
    inactiveMemCurrency?: BFChainCoreTools.KeypointPackager.Assets.MemCurrencyModel,
  ) {
    if (!inactiveMemCurrency) {
      return;
    }
    const memCurrencyMemory = this.__memoryStorage.getInactiveMemory(
      ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_CURRENCY,
    );
    for (const name in inactiveMemCurrency) {
      if (memCurrencyMemory[name]) {
        continue;
      }
      memCurrencyMemory[name] = inactiveMemCurrency[name];
    }
  }

  /**
   * 恢复不活跃的 locationName 信息
   *
   * @param inactiveMemLocationNames
   */
  private __restoreInactiveMemLocationName(
    inactiveMemLocationNames?: BFChainCoreTools.KeypointPackager.Assets.MemLocationNameIndexesModel,
  ) {
    if (!inactiveMemLocationNames) {
      return;
    }
    const memLocationNameMemory = this.__memoryStorage.getInactiveMemory(
      ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_LOCATIONNAME,
    );
    for (const magic in inactiveMemLocationNames) {
      const magicDapps = inactiveMemLocationNames[magic];
      for (const lns in magicDapps) {
        if (!memLocationNameMemory[magic]) {
          memLocationNameMemory[magic] = {};
        }
        if (memLocationNameMemory[magic][lns]) {
          continue;
        }
        memLocationNameMemory[magic][lns] = magicDapps[lns];
      }
    }
  }

  /**
   * 恢复不活跃的 magic
   *
   * @param inactiveMemMagics
   */
  private __restoreInactiveMemMagic(
    inactiveMemMagics?: BFChainCoreTools.KeypointPackager.Assets.MemMagicModel,
  ) {
    if (!inactiveMemMagics) {
      return;
    }
    const memMagicMemory = this.__memoryStorage.getInactiveMemory(
      ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_MAGIC,
    );
    for (const magic in inactiveMemMagics) {
      if (memMagicMemory[magic]) {
        continue;
      }
      memMagicMemory[magic] = inactiveMemMagics[magic];
    }
  }

  /**
   * 恢复不活跃的 chain
   *
   * @param inactiveMemChain
   */
  private __restoreInactiveMemChain(
    inactiveMemChain?: BFChainCoreTools.KeypointPackager.Assets.MemChainIndexesModel,
  ) {
    if (!inactiveMemChain) {
      return;
    }
    const memChainMemory = this.__memoryStorage.getInactiveMemory(
      ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_CHAIN,
    );
    for (const magic in inactiveMemChain) {
      if (memChainMemory[magic]) {
        continue;
      }
      memChainMemory[magic] = inactiveMemChain[magic];
    }
  }

  /**
   * 恢复不活跃的 username
   *
   * @param inactiveMemUsernames
   */
  private __restoreInactiveMemUsername(
    inactiveMemUsernames?: BFChainCoreTools.KeypointPackager.Assets.MemUsernameModel,
  ) {
    if (!inactiveMemUsernames) {
      return;
    }
    const memUsernameMemory = this.__memoryStorage.getInactiveMemory(
      ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_USERNAME,
    );
    for (const magic in inactiveMemUsernames) {
      if (memUsernameMemory[magic]) {
        continue;
      }
      memUsernameMemory[magic] = inactiveMemUsernames[magic];
    }
  }

  /**
   * 恢复不活跃的 vote
   *
   * @param inactiveMemVotes
   */
  private __restoreInactiveMemVote(
    inactiveMemVotes?: BFChainCoreTools.KeypointPackager.Assets.MemVotesIndexesModel,
  ) {
    return true;
  }

  /**
   * 恢复不活跃的 entityFactory
   *
   * @param inactiveMemEntityFactory
   */
  private __restoreInactiveMemEntityFactory(
    inactiveMemEntityFactory?: BFChainCoreTools.KeypointPackager.Assets.MemEntityFactoryIndexesModel,
  ) {
    if (!inactiveMemEntityFactory) {
      return;
    }
    const memEntityFactoryMemory = this.__memoryStorage.getInactiveMemory(
      ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_ENTITY_FACTORY,
    );
    for (const magic in inactiveMemEntityFactory) {
      const magicEntityFactory = inactiveMemEntityFactory[magic];
      if (!memEntityFactoryMemory[magic]) {
        memEntityFactoryMemory[magic] = {};
      }
      for (const factoryId in magicEntityFactory) {
        if (memEntityFactoryMemory[magic][factoryId]) {
          continue;
        }
        memEntityFactoryMemory[magic][factoryId] = inactiveMemEntityFactory[magic][factoryId];
      }
    }
  }

  /**
   * 恢复不活跃的 entity
   *
   * @param inactiveMemEntity
   */
  private __restoreInactiveMemEntity(
    inactiveMemEntity?: BFChainCoreTools.KeypointPackager.Assets.MemEntityIndexesModel,
  ) {
    if (!inactiveMemEntity) {
      return;
    }
    const memEntityMemory = this.__memoryStorage.getInactiveMemory(
      ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_ENTITY,
    );
    for (const magic in inactiveMemEntity) {
      const magicFactoryEntity = inactiveMemEntity[magic];
      if (!memEntityMemory[magic]) {
        memEntityMemory[magic] = {};
      }
      for (const factoryId in magicFactoryEntity) {
        if (!memEntityMemory[magic][factoryId]) {
          memEntityMemory[magic][factoryId] = {};
        }
        const factoryEntity = magicFactoryEntity[factoryId];
        for (const entityId in factoryEntity) {
          if (memEntityMemory[magic][factoryId][entityId]) {
            continue;
          }
          memEntityMemory[magic][factoryId][entityId] =
            inactiveMemEntity[magic][factoryId][entityId];
        }
      }
    }
  }

  /**
   * 恢复不活跃的 migrateCertificate
   *
   * @param inactiveMemMigrateCertificate
   */
  private __restoreInactiveMemMigrateCertificate(
    inactiveMemMigrateCertificate?: BFChainCoreTools.KeypointPackager.Assets.MemMigrateCertificateModel,
  ) {
    if (!inactiveMemMigrateCertificate) {
      return;
    }
    const memMigrateCertificateMemory = this.__memoryStorage.getInactiveMemory(
      ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_MIGRATE_CERTIFICATE,
    );
    for (const memMigrateCertificateId in inactiveMemMigrateCertificate) {
      if (memMigrateCertificateMemory[memMigrateCertificateId]) {
        continue;
      }
      memMigrateCertificateMemory[memMigrateCertificateId] =
        inactiveMemMigrateCertificate[memMigrateCertificateId];
    }
  }

  /**
   * 恢复不活跃的 certificate 信息
   *
   * @param inactiveMemCertificate
   */
  private __restoreInactiveMemCertificate(
    inactiveMemCertificate?: BFChainCoreTools.KeypointPackager.Assets.MemCertificateIndexesModel,
  ) {
    if (!inactiveMemCertificate) {
      return;
    }
    const memCertificateMemory = this.__memoryStorage.getInactiveMemory(
      ASSET_MEMORY_STORAGE_KEYS.MEMTEMP_MEM_CERTIFICATE,
    );
    for (const magic in inactiveMemCertificate) {
      const magicCertificate = inactiveMemCertificate[magic];
      for (const certificateId in magicCertificate) {
        if (!memCertificateMemory[magic]) {
          memCertificateMemory[magic] = {};
        }
        if (memCertificateMemory[magic][certificateId]) {
          continue;
        }
        memCertificateMemory[magic][certificateId] = magicCertificate[certificateId];
      }
    }
  }

  /**
   * 从文件中读取关键检查点
   *
   * @param options
   * @param skiper
   */
  restoreCheckPoint(options: BFChainCoreTools.KeypointPackager.RestoreCheckPointOptions) {
    const logger = this.__logger;
    const fileHelper = this.__fileHelper;
    const memoryStorage = this.__memoryStorage;
    const { dirName, inactiveDirName, lastBlockHeight } = options;
    const __path = this.__getCheckpointPath(dirName);
    // 1 读取所有的meminfo的文件名
    const { memForTempFilePaths, uselessMemForTempFilePaths } = this.__getCheckpointPaths(__path);
    // 2 读取所有备份信息内存.

    const resotreActiveData = (filePath: string) => {
      logger.debug(`开始读取 ${filePath}`);
      const buf = fileHelper.readFileFromPath(filePath);
      const results = (v8 as any).deserialize(buf);
      memoryStorage.restore(results);
      logger.debug(`读取 ${filePath} 完成`);
    };
    for (const memForTempFilePath of memForTempFilePaths) {
      resotreActiveData(memForTempFilePath);
    }
    const restoreInactiveData = (filePath: string) => {
      logger.debug(`开始读取 ${filePath}`);
      const inactiveBuf = fileHelper.readFileFromPath(filePath);
      const inactiveResult: {
        memTemp_memAsset: BFChainCoreTools.KeypointPackager.Assets.MemAssetsIndexesModel;
        memTemp_memDapp: BFChainCoreTools.KeypointPackager.Assets.MemDappsIndexesModel;
        memTemp_memLocationName: BFChainCoreTools.KeypointPackager.Assets.MemLocationNameIndexesModel;
        memTemp_memCurrency: BFChainCoreTools.KeypointPackager.Assets.MemCurrencyModel;
        memTemp_memMagic: BFChainCoreTools.KeypointPackager.Assets.MemMagicModel;
        memTemp_memChain: BFChainCoreTools.KeypointPackager.Assets.MemChainIndexesModel;
        memTemp_memVote: BFChainCoreTools.KeypointPackager.Assets.MemVotesIndexesModel;
        memTemp_memUsername: BFChainCoreTools.KeypointPackager.Assets.MemUsernameModel;
        memTemp_memEntityFactory: BFChainCoreTools.KeypointPackager.Assets.MemEntityFactoryIndexesModel;
        memTemp_memEntity: BFChainCoreTools.KeypointPackager.Assets.MemEntityIndexesModel;
        memTemp_memMigrateCertificate: BFChainCoreTools.KeypointPackager.Assets.MemMigrateCertificateModel;
        memTemp_memCertificate: BFChainCoreTools.KeypointPackager.Assets.MemCertificateIndexesModel;
      } = (v8 as any).deserialize(inactiveBuf);
      this.__restoreInactiveMemAsset(inactiveResult.memTemp_memAsset);
      this.__restoreInactiveMemDApp(inactiveResult.memTemp_memDapp);
      this.__restoreInactiveMemCurrency(inactiveResult.memTemp_memCurrency);
      this.__restoreInactiveMemLocationName(inactiveResult.memTemp_memLocationName);
      this.__restoreInactiveMemMagic(inactiveResult.memTemp_memMagic);
      this.__restoreInactiveMemChain(inactiveResult.memTemp_memChain);
      this.__restoreInactiveMemUsername(inactiveResult.memTemp_memUsername);
      this.__restoreInactiveMemVote(inactiveResult.memTemp_memVote);
      this.__restoreInactiveMemEntityFactory(inactiveResult.memTemp_memEntityFactory);
      this.__restoreInactiveMemEntity(inactiveResult.memTemp_memEntity);
      this.__restoreInactiveMemMigrateCertificate(inactiveResult.memTemp_memMigrateCertificate);
      this.__restoreInactiveMemCertificate(inactiveResult.memTemp_memCertificate);
      logger.debug(`读取 ${filePath} 完成`);
    };
    // 如果存在旧版的不活跃数据则恢复
    for (const uselessMemForTempFilePath of uselessMemForTempFilePaths) {
      restoreInactiveData(uselessMemForTempFilePath);
    }
    // 如果存在新版的不活跃数据则恢复
    if (inactiveDirName) {
      const __inactivePath = this.__getCheckpointPath(inactiveDirName);
      if (fs.existsSync(__inactivePath)) {
        const inactiveFileNames = fs.readdirSync(__inactivePath);
        const inactiveFilePaths = inactiveFileNames
          .filter((file) => file.includes(MEMORY_FLAG.MEMFORTEMP))
          .map((file) => `${__inactivePath}/${file}`);

        for (const inactiveFilePath of inactiveFilePaths) {
          restoreInactiveData(inactiveFilePath);
        }
      }
    }

    logger.debug(`读取检查点完成 lastBlockHeight ${lastBlockHeight}`);
  }
}
