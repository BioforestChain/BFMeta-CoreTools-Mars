import { ModuleStroge } from "@bfchain/util";
import { ACCOUNT_MEMORY_STORAGE_KEYS } from "./constants";
export declare class AccountKeypoint {
    private __logger;
    private __checkpointRootPath;
    private __fileHelper;
    constructor(__logger: BFChainCoreTools.Logger, __checkpointRootPath: string);
    static from(args: {
        logger: BFChainCoreTools.Logger;
        checkpointRootPath: string;
    }, moduleMap?: ModuleStroge): AccountKeypoint;
    private __memoryStorage;
    initMemoryStorage(): void;
    get getMemory(): <K extends ACCOUNT_MEMORY_STORAGE_KEYS>(key: K) => {
        memInfo_delegateMap: Map<string, BFChainCoreTools.Accounts.AccountInfoModel>;
        memInfo_newDelegateMap: Map<string, BFChainCoreTools.Accounts.AccountInfoModel>;
        memInfo_ordinaryAccountsInfo: BFChainCoreTools.Accounts.OrdinaryAccountsInfoModel;
        memInfo_delegateAccountsInfo: BFChainCoreTools.Accounts.DelegateAccountsInfoModel;
        memInfo_accountsAssets: BFChainCoreTools.Accounts.AccountsAssetsModel;
        memInfo_accountsFrozenAssets: BFChainCoreTools.Accounts.AccountsFrozenAssetsModel;
        memInfo_deletedFrozenAssets: BFChainCoreTools.Accounts.DeletedFrozenAssetsModel;
    }[K];
    get getInactiveMemory(): <K extends ACCOUNT_MEMORY_STORAGE_KEYS>(key: K) => {
        memInfo_delegateMap: Map<string, BFChainCoreTools.Accounts.AccountInfoModel>;
        memInfo_newDelegateMap: Map<string, BFChainCoreTools.Accounts.AccountInfoModel>;
        memInfo_ordinaryAccountsInfo: BFChainCoreTools.Accounts.OrdinaryAccountsInfoModel;
        memInfo_delegateAccountsInfo: BFChainCoreTools.Accounts.DelegateAccountsInfoModel;
        memInfo_accountsAssets: BFChainCoreTools.Accounts.AccountsAssetsModel;
        memInfo_accountsFrozenAssets: BFChainCoreTools.Accounts.AccountsFrozenAssetsModel;
        memInfo_deletedFrozenAssets: BFChainCoreTools.Accounts.DeletedFrozenAssetsModel;
    }[K];
    get backup(): (path: string) => void;
    get backupInactiveMemory(): (path: string) => void;
    setDelegateAccountsInfo(value: BFChainCoreTools.Accounts.DelegateAccountsInfoModel): void;
    setAccountsFrozenAssets(value: BFChainCoreTools.Accounts.AccountsFrozenAssetsModel): void;
    setDeletedFrozenAssets(value: BFChainCoreTools.Accounts.DeletedFrozenAssetsModel): void;
    private __getCheckpointPath;
    private __getCheckpointPaths;
    private __restoreCheckPointWithSkiper;
    private __restoreCheckPointWithoutSkiper;
    restoreCheckPoint(options: BFChainCoreTools.RestoreCheckPointOptions, skiper?: (address: string) => boolean): void;
}
