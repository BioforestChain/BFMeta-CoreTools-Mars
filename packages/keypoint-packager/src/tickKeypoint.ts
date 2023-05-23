import * as fs from "node:fs";
import * as v8 from "node:v8";
import { Inject, Injectable, ModuleStroge, Resolve, cacheGetter } from "@bfchain/util";
import { FileHelper } from "./fileHelper";
import { MemoryStorage } from "./storage";
import { TICK_MEMORY_STORAGE_KEYS, KEYPOINT_PACKAGER_INJECT_ARGS, MEMORY_FLAG } from "./constants";

@Injectable()
export class TickKeypoint {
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
      TickKeypoint,
      moduleMap.installMask(
        new ModuleStroge([
          [KEYPOINT_PACKAGER_INJECT_ARGS.logger, args.logger],
          [KEYPOINT_PACKAGER_INJECT_ARGS.checkpointRootPath, args.checkpointRootPath],
        ]),
      ),
    );
  }

  private __memoryStorage = new MemoryStorage<{
    [TICK_MEMORY_STORAGE_KEYS.ROUND_ROUND_DELEGATES]: BFChainCoreTools.KeypointPackager.Ticks.RoundDelegatesModel;
    [TICK_MEMORY_STORAGE_KEYS.ROUND_BALANCE_AND_TX_RATE]: BFChainCoreTools.KeypointPackager.Ticks.BalanceAndTxRateModel;
    [TICK_MEMORY_STORAGE_KEYS.ROUND_VOTE_RECORDS]: BFChainCoreTools.KeypointPackager.Ticks.VoteRecordsModel;
    [TICK_MEMORY_STORAGE_KEYS.ROUND_DELEGATES_VOTERS]: BFChainCoreTools.KeypointPackager.Ticks.DelegatesVotersModel;
    [TICK_MEMORY_STORAGE_KEYS.ROUND_VOTE_ACCOUNTS]: BFChainCoreTools.KeypointPackager.Ticks.VoteAccountsModel;
    [TICK_MEMORY_STORAGE_KEYS.ROUND_MAX_TX_COUNT]: number;
    [TICK_MEMORY_STORAGE_KEYS.ROUND_MAX_BEGIN_BALANCE]: bigint;
  }>(this.__fileHelper);

  initMemoryStorage() {
    const memoryStorage = this.__memoryStorage;
    memoryStorage.initMemory(TICK_MEMORY_STORAGE_KEYS.ROUND_BALANCE_AND_TX_RATE, {});
    memoryStorage.initMemory(TICK_MEMORY_STORAGE_KEYS.ROUND_DELEGATES_VOTERS, {});

    this.resetMemory();

    this.__logger.debug(`Init asset memory storage`);
  }

  resetMemory() {
    const memoryStorage = this.__memoryStorage;
    memoryStorage.initMemory(TICK_MEMORY_STORAGE_KEYS.ROUND_VOTE_ACCOUNTS, {});
    memoryStorage.initMemory(TICK_MEMORY_STORAGE_KEYS.ROUND_VOTE_RECORDS, {});
    memoryStorage.initMemory(TICK_MEMORY_STORAGE_KEYS.ROUND_MAX_BEGIN_BALANCE, BigInt(0));
    memoryStorage.initMemory(TICK_MEMORY_STORAGE_KEYS.ROUND_MAX_TX_COUNT, 0);
    memoryStorage.initMemory(TICK_MEMORY_STORAGE_KEYS.ROUND_ROUND_DELEGATES, {});
  }

  setBalanceAndTxRate(value: { [key: number]: bigint }) {
    this.__memoryStorage.setMemory(TICK_MEMORY_STORAGE_KEYS.ROUND_BALANCE_AND_TX_RATE, value);
  }

  setMaxBeginBalance(value: bigint) {
    this.__memoryStorage.setMemory(TICK_MEMORY_STORAGE_KEYS.ROUND_MAX_BEGIN_BALANCE, value);
  }

  setMaxTxCount(value: number) {
    this.__memoryStorage.setMemory(TICK_MEMORY_STORAGE_KEYS.ROUND_MAX_TX_COUNT, value);
  }

  @cacheGetter
  get getMemory() {
    return this.__memoryStorage.getMemory.bind(this.__memoryStorage);
  }

  // @cacheGetter
  // get getInactiveMemory() {
  //     return this.__memoryStorage.getInactiveMemory.bind(this.__memoryStorage);
  // }

  @cacheGetter
  get backup() {
    return this.__memoryStorage.backup.bind(this.__memoryStorage);
  }

  // @cacheGetter
  // get backupInactiveMemory() {
  //     return this.__memoryStorage.backupInactiveMemory.bind(this.__memoryStorage);
  // }

  private __getCheckpointPath(checkpointName: string) {
    return `${this.__checkpointRootPath}/${checkpointName}`;
  }

  private __getCheckpointPaths(checkpointPath: string) {
    const allFiles = fs.readdirSync(checkpointPath);
    const memTickFilePaths: string[] = [];
    for (const file of allFiles) {
      if (file.includes(MEMORY_FLAG.MEMTICK)) {
        memTickFilePaths[memTickFilePaths.length] = `${checkpointPath}/${file}`;
      }
    }
    return memTickFilePaths;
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
    const { dirName, lastBlockHeight } = options;
    const __path = this.__getCheckpointPath(dirName);
    // 1 读取所有的meminfo的文件名
    const memTickFilePaths = this.__getCheckpointPaths(__path);
    // 2 读取所有备份信息内存.

    const resotreActiveData = (filePath: string) => {
      logger.debug(`开始读取 ${filePath}`);
      const buf = fileHelper.readFileFromPath(filePath);
      const results = (v8 as any).deserialize(buf);
      memoryStorage.restore(results);
      logger.debug(`读取 ${filePath} 完成`);
    };
    for (const memTickFilePath of memTickFilePaths) {
      resotreActiveData(memTickFilePath);
    }

    logger.debug(`读取检查点完成 lastBlockHeight ${lastBlockHeight}`);
  }
}
