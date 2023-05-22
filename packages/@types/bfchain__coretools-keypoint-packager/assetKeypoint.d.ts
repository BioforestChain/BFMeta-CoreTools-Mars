import { ModuleStroge } from "@bfchain/util";
import { ASSET_MEMORY_STORAGE_KEYS } from "./constants";
export declare class AssetKeypoint {
    private __logger;
    private __checkpointRootPath;
    private __fileHelper;
    constructor(__logger: {
        debug: (message: any, data?: any) => void;
    }, __checkpointRootPath: string);
    static from(args: {
        logger: BFChainCoreTools.Logger;
        checkpointRootPath: string;
    }, moduleMap?: ModuleStroge): AssetKeypoint;
    private __memoryStorage;
    initMemoryStorage(): void;
    get getMemory(): <K extends ASSET_MEMORY_STORAGE_KEYS>(key: K) => {
        memTemp_memAsset: BFChainCoreTools.Assets.MemAssetsIndexesModel;
        memTemp_memDapp: BFChainCoreTools.Assets.MemDappsIndexesModel;
        memTemp_memLocationName: BFChainCoreTools.Assets.MemLocationNameIndexesModel;
        memTemp_memDisableLocationName: BFChainCoreTools.Assets.MemDisableLocationNameModel;
        memTemp_memCurrency: BFChainCoreTools.Assets.MemCurrencyModel;
        memTemp_memDisableCurrency: BFChainCoreTools.Assets.MemCurrencyModel;
        memTemp_memMagic: BFChainCoreTools.Assets.MemMagicModel;
        memTemp_memChain: BFChainCoreTools.Assets.MemChainIndexesModel;
        memTemp_memVote: BFChainCoreTools.Assets.MemVotesIndexesModel;
        memTemp_memUsername: BFChainCoreTools.Assets.MemUsernameModel;
        memTemp_memEntityFactory: BFChainCoreTools.Assets.MemEntityFactoryIndexesModel;
        memTemp_memEntity: BFChainCoreTools.Assets.MemEntityIndexesModel;
        memInfo_deletedEntities: BFChainCoreTools.Assets.DeletedEntitiesModel;
        memTemp_memMigrateCertificate: BFChainCoreTools.Assets.MemMigrateCertificateModel;
    }[K];
    get getInactiveMemory(): <K extends ASSET_MEMORY_STORAGE_KEYS>(key: K) => {
        memTemp_memAsset: BFChainCoreTools.Assets.MemAssetsIndexesModel;
        memTemp_memDapp: BFChainCoreTools.Assets.MemDappsIndexesModel;
        memTemp_memLocationName: BFChainCoreTools.Assets.MemLocationNameIndexesModel;
        memTemp_memDisableLocationName: BFChainCoreTools.Assets.MemDisableLocationNameModel;
        memTemp_memCurrency: BFChainCoreTools.Assets.MemCurrencyModel;
        memTemp_memDisableCurrency: BFChainCoreTools.Assets.MemCurrencyModel;
        memTemp_memMagic: BFChainCoreTools.Assets.MemMagicModel;
        memTemp_memChain: BFChainCoreTools.Assets.MemChainIndexesModel;
        memTemp_memVote: BFChainCoreTools.Assets.MemVotesIndexesModel;
        memTemp_memUsername: BFChainCoreTools.Assets.MemUsernameModel;
        memTemp_memEntityFactory: BFChainCoreTools.Assets.MemEntityFactoryIndexesModel;
        memTemp_memEntity: BFChainCoreTools.Assets.MemEntityIndexesModel;
        memInfo_deletedEntities: BFChainCoreTools.Assets.DeletedEntitiesModel;
        memTemp_memMigrateCertificate: BFChainCoreTools.Assets.MemMigrateCertificateModel;
    }[K];
    get backup(): (path: string) => void;
    get backupInactiveMemory(): (path: string) => void;
    setEntity(value: BFChainCoreTools.Assets.MemEntityIndexesModel): void;
    setDeletedEntities(value: BFChainCoreTools.Assets.DeletedEntitiesModel): void;
    private __getCheckpointPath;
    private __getCheckpointPaths;
    private __restoreInactiveMemAsset;
    private __restoreInactiveMemDApp;
    private __restoreInactiveMemCurrency;
    private __restoreInactiveMemLocationName;
    private __restoreInactiveMemMagic;
    private __restoreInactiveMemChain;
    private __restoreInactiveMemUsername;
    private __restoreInactiveMemVote;
    private __restoreInactiveMemEntityFactory;
    private __restoreInactiveMemEntity;
    private __restoreInactiveMemMigrateCertificate;
    restoreCheckPoint(options: BFChainCoreTools.RestoreCheckPointOptions): void;
}
