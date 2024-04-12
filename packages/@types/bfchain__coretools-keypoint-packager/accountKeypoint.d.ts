import { ModuleStroge } from "@bfchain/util";
import { ACCOUNT_MEMORY_STORAGE_KEYS } from "./constants";
import { FROZEN_REASON } from "@bfchain/core";
export declare class AccountKeypoint {
    private __logger;
    private __checkpointRootPath;
    private __fileHelper;
    constructor(__logger: BFChainCoreTools.KeypointPackager.Logger, __checkpointRootPath: string);
    static from(args: {
        logger: BFChainCoreTools.KeypointPackager.Logger;
        checkpointRootPath: string;
    }, moduleMap?: ModuleStroge): AccountKeypoint;
    private __memoryStorage;
    initMemoryStorage(): void;
    get getMemory(): <K extends ACCOUNT_MEMORY_STORAGE_KEYS>(key: K) => {
        memInfo_generatorMap: Map<string, BFChainCoreTools.KeypointPackager.Accounts.AccountInfoModel>;
        meminfo_shareHolderMap: Map<string, BFChainCoreTools.KeypointPackager.Accounts.AccountInfoModel>;
        memInfo_accountsInfos: BFChainCoreTools.KeypointPackager.Accounts.AccountsInfosModel;
        memInfo_accountsFrozenAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountsFrozenAssetsModel;
        memInfo_deletedFrozenAssets: BFChainCoreTools.KeypointPackager.Accounts.DeletedFrozenAssetsModel;
        memInfo_giftFrozenAssetsMap: Map<string, BFChainCoreTools.KeypointPackager.Accounts.FrozenAssetModel>;
        memInfo_trustFrozenAssetsMap: Map<string, BFChainCoreTools.KeypointPackager.Accounts.FrozenAssetModel>;
        memInfo_entityFrozenAssetsMap: Map<string, BFChainCoreTools.KeypointPackager.Accounts.FrozenAssetModel>;
        memInfo_exchangeFrozenAssetsMap: Map<string, BFChainCoreTools.KeypointPackager.Accounts.FrozenAssetModel>;
        memInfo_accountsStakeAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountStakeAssetsModel;
    }[K];
    get getInactiveMemory(): <K extends ACCOUNT_MEMORY_STORAGE_KEYS>(key: K) => {
        memInfo_generatorMap: Map<string, BFChainCoreTools.KeypointPackager.Accounts.AccountInfoModel>;
        meminfo_shareHolderMap: Map<string, BFChainCoreTools.KeypointPackager.Accounts.AccountInfoModel>;
        memInfo_accountsInfos: BFChainCoreTools.KeypointPackager.Accounts.AccountsInfosModel;
        memInfo_accountsFrozenAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountsFrozenAssetsModel;
        memInfo_deletedFrozenAssets: BFChainCoreTools.KeypointPackager.Accounts.DeletedFrozenAssetsModel;
        memInfo_giftFrozenAssetsMap: Map<string, BFChainCoreTools.KeypointPackager.Accounts.FrozenAssetModel>;
        memInfo_trustFrozenAssetsMap: Map<string, BFChainCoreTools.KeypointPackager.Accounts.FrozenAssetModel>;
        memInfo_entityFrozenAssetsMap: Map<string, BFChainCoreTools.KeypointPackager.Accounts.FrozenAssetModel>;
        memInfo_exchangeFrozenAssetsMap: Map<string, BFChainCoreTools.KeypointPackager.Accounts.FrozenAssetModel>;
        memInfo_accountsStakeAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountStakeAssetsModel;
    }[K];
    get backup(): (path: string) => void;
    get backupInactiveMemory(): (path: string) => void;
    setAccountsFrozenAssets(value: BFChainCoreTools.KeypointPackager.Accounts.AccountsFrozenAssetsModel): void;
    setDeletedFrozenAssets(value: BFChainCoreTools.KeypointPackager.Accounts.DeletedFrozenAssetsModel): void;
    private __getCheckpointPath;
    private __getCheckpointPaths;
    getFrozenAssetMapKey(frozenId: string, assetType: string): string;
    storeFrozenAssetsMap(frozenAsset: BFChainCoreTools.KeypointPackager.Accounts.FrozenAssetModel): void;
    deleteFrozenAssetsMap(frozenId: string, frozenReason: FROZEN_REASON, assetType: string): void;
    private __restoreFrozenAssetsMap;
    storeAccountInfo(accountInfo: BFChainCoreTools.KeypointPackager.Accounts.AccountInfoModel): void;
    private __restoreCheckPointWithSkiper;
    private __restoreCheckPointWithoutSkiper;
    restoreCheckPoint(options: BFChainCoreTools.KeypointPackager.RestoreCheckPointOptions, skiper?: (address: string) => boolean): void;
}
