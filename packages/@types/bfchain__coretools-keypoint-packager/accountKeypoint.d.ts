import { ModuleStroge } from "@bfchain/util";
import { ACCOUNT_MEMORY_STORAGE_KEYS } from "./constants";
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
        memInfo_delegateMap: Map<string, BFChainCoreTools.KeypointPackager.Accounts.AccountInfoModel>;
        memInfo_newDelegateMap: Map<string, BFChainCoreTools.KeypointPackager.Accounts.AccountInfoModel>;
        memInfo_ordinaryAccountsInfo: BFChainCoreTools.KeypointPackager.Accounts.OrdinaryAccountsInfoModel;
        memInfo_delegateAccountsInfo: BFChainCoreTools.KeypointPackager.Accounts.DelegateAccountsInfoModel;
        memInfo_accountsAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountsAssetsModel;
        memInfo_accountsFrozenAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountsFrozenAssetsModel;
        memInfo_deletedFrozenAssets: BFChainCoreTools.KeypointPackager.Accounts.DeletedFrozenAssetsModel;
    }[K];
    get getInactiveMemory(): <K extends ACCOUNT_MEMORY_STORAGE_KEYS>(key: K) => {
        memInfo_delegateMap: Map<string, BFChainCoreTools.KeypointPackager.Accounts.AccountInfoModel>;
        memInfo_newDelegateMap: Map<string, BFChainCoreTools.KeypointPackager.Accounts.AccountInfoModel>;
        memInfo_ordinaryAccountsInfo: BFChainCoreTools.KeypointPackager.Accounts.OrdinaryAccountsInfoModel;
        memInfo_delegateAccountsInfo: BFChainCoreTools.KeypointPackager.Accounts.DelegateAccountsInfoModel;
        memInfo_accountsAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountsAssetsModel;
        memInfo_accountsFrozenAssets: BFChainCoreTools.KeypointPackager.Accounts.AccountsFrozenAssetsModel;
        memInfo_deletedFrozenAssets: BFChainCoreTools.KeypointPackager.Accounts.DeletedFrozenAssetsModel;
    }[K];
    get backup(): (path: string) => void;
    get backupInactiveMemory(): (path: string) => void;
    setDelegateAccountsInfo(value: BFChainCoreTools.KeypointPackager.Accounts.DelegateAccountsInfoModel): void;
    setAccountsFrozenAssets(value: BFChainCoreTools.KeypointPackager.Accounts.AccountsFrozenAssetsModel): void;
    setDeletedFrozenAssets(value: BFChainCoreTools.KeypointPackager.Accounts.DeletedFrozenAssetsModel): void;
    private __getCheckpointPath;
    private __getCheckpointPaths;
    private __restoreCheckPointWithSkiper;
    private __restoreCheckPointWithoutSkiper;
    restoreCheckPoint(options: BFChainCoreTools.KeypointPackager.RestoreCheckPointOptions, skiper?: (address: string) => boolean): void;
}
