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
        logger: BFChainCoreTools.KeypointPackager.Logger;
        checkpointRootPath: string;
    }, moduleMap?: ModuleStroge): AssetKeypoint;
    private __memoryStorage;
    initMemoryStorage(): void;
    get getMemory(): <K extends ASSET_MEMORY_STORAGE_KEYS>(key: K) => {
        memTemp_memAsset: BFChainCoreTools.KeypointPackager.Assets.MemAssetsIndexesModel;
        memTemp_memDapp: BFChainCoreTools.KeypointPackager.Assets.MemDappsIndexesModel;
        memTemp_memLocationName: BFChainCoreTools.KeypointPackager.Assets.MemLocationNameIndexesModel;
        memTemp_memDisableLocationName: BFChainCoreTools.KeypointPackager.Assets.MemDisableLocationNameModel;
        memTemp_memCurrency: BFChainCoreTools.KeypointPackager.Assets.MemCurrencyModel;
        memTemp_memDisableCurrency: BFChainCoreTools.KeypointPackager.Assets.MemCurrencyModel;
        memTemp_memMagic: BFChainCoreTools.KeypointPackager.Assets.MemMagicModel;
        memTemp_memChain: BFChainCoreTools.KeypointPackager.Assets.MemChainIndexesModel;
        memTemp_memVote: BFChainCoreTools.KeypointPackager.Assets.MemVotesIndexesModel;
        memTemp_memUsername: BFChainCoreTools.KeypointPackager.Assets.MemUsernameModel;
        memTemp_memEntityFactory: BFChainCoreTools.KeypointPackager.Assets.MemEntityFactoryIndexesModel;
        memTemp_memEntity: BFChainCoreTools.KeypointPackager.Assets.MemEntityIndexesModel;
        memInfo_deletedEntities: BFChainCoreTools.KeypointPackager.Assets.DeletedEntitiesModel;
        memTemp_memMigrateCertificate: BFChainCoreTools.KeypointPackager.Assets.MemMigrateCertificateModel;
        memTemp_memCertificate: BFChainCoreTools.KeypointPackager.Assets.MemCertificateIndexesModel;
    }[K];
    get getInactiveMemory(): <K extends ASSET_MEMORY_STORAGE_KEYS>(key: K) => {
        memTemp_memAsset: BFChainCoreTools.KeypointPackager.Assets.MemAssetsIndexesModel;
        memTemp_memDapp: BFChainCoreTools.KeypointPackager.Assets.MemDappsIndexesModel;
        memTemp_memLocationName: BFChainCoreTools.KeypointPackager.Assets.MemLocationNameIndexesModel;
        memTemp_memDisableLocationName: BFChainCoreTools.KeypointPackager.Assets.MemDisableLocationNameModel;
        memTemp_memCurrency: BFChainCoreTools.KeypointPackager.Assets.MemCurrencyModel;
        memTemp_memDisableCurrency: BFChainCoreTools.KeypointPackager.Assets.MemCurrencyModel;
        memTemp_memMagic: BFChainCoreTools.KeypointPackager.Assets.MemMagicModel;
        memTemp_memChain: BFChainCoreTools.KeypointPackager.Assets.MemChainIndexesModel;
        memTemp_memVote: BFChainCoreTools.KeypointPackager.Assets.MemVotesIndexesModel;
        memTemp_memUsername: BFChainCoreTools.KeypointPackager.Assets.MemUsernameModel;
        memTemp_memEntityFactory: BFChainCoreTools.KeypointPackager.Assets.MemEntityFactoryIndexesModel;
        memTemp_memEntity: BFChainCoreTools.KeypointPackager.Assets.MemEntityIndexesModel;
        memInfo_deletedEntities: BFChainCoreTools.KeypointPackager.Assets.DeletedEntitiesModel;
        memTemp_memMigrateCertificate: BFChainCoreTools.KeypointPackager.Assets.MemMigrateCertificateModel;
        memTemp_memCertificate: BFChainCoreTools.KeypointPackager.Assets.MemCertificateIndexesModel;
    }[K];
    get backup(): (path: string) => void;
    get backupInactiveMemory(): (path: string) => void;
    setEntity(value: BFChainCoreTools.KeypointPackager.Assets.MemEntityIndexesModel): void;
    setDeletedEntities(value: BFChainCoreTools.KeypointPackager.Assets.DeletedEntitiesModel): void;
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
    private __restoreInactiveMemCertificate;
    restoreCheckPoint(options: BFChainCoreTools.KeypointPackager.RestoreCheckPointOptions): void;
}
