export declare const enum MEMORY_FLAG {
    MEMINFO = "memInfo",
    MEMFORTEMP = "memForTemp",
    MEMTICK = "calcEquities",
    USELESS = "useless"
}
export declare const enum ACCOUNT_MEMORY_STORAGE_KEYS {
    MEMINFO_DELEGATE_MAP = "memInfo_delegateMap",
    MEMINFO_NEW_DELEGATE_MAP = "memInfo_newDelegateMap",
    MEMINFO_ORDINARY_ACCOUNTS_INFO = "memInfo_ordinaryAccountsInfo",
    MEMINFO_DELEGATE_ACCOUNTS_INFO = "memInfo_delegateAccountsInfo",
    MEMINFO_ACCOUNTS_ASSETS = "memInfo_accountsAssets",
    MEMINFO_ACCOUNTS_FROZEN_ASSETS = "memInfo_accountsFrozenAssets",
    MEMINFO_DELETED_FROZEN_ASSETS = "memInfo_deletedFrozenAssets"
}
export declare const enum ASSET_MEMORY_STORAGE_KEYS {
    MEMTEMP_MEM_ASSET = "memTemp_memAsset",
    MEMTEMP_MEM_DAPP = "memTemp_memDapp",
    MEMTEMP_MEM_LOCATIONNAME = "memTemp_memLocationName",
    MEMTEMP_MEM_DISABLE_LOCATIONNAME = "memTemp_memDisableLocationName",
    MEMTEMP_MEM_CURRENCY = "memTemp_memCurrency",
    MEMTEMP_MEM_DISABLE_CURRENCY = "memTemp_memDisableCurrency",
    MEMTEMP_MEM_MAGIC = "memTemp_memMagic",
    MEMTEMP_MEM_CHAIN = "memTemp_memChain",
    MEMTEMP_MEM_VOTE = "memTemp_memVote",
    MEMTEMP_MEM_USERNAME = "memTemp_memUsername",
    MEMTEMP_MEM_ENTITY_FACTORY = "memTemp_memEntityFactory",
    MEMTEMP_MEM_ENTITY = "memTemp_memEntity",
    MEMTEMP_MEM_MIGRATE_CERTIFICATE = "memTemp_memMigrateCertificate",
    MEMTEMP_MEM_DELETED_ENTITIES = "memInfo_deletedEntities",
    MEMTEMP_MEM_CERTIFICATE = "memTemp_memCertificate"
}
export declare const enum TICK_MEMORY_STORAGE_KEYS {
    ROUND_ROUND_DELEGATES = "round_roundDelegates",
    ROUND_BALANCE_AND_TX_RATE = "round_balanceAndTxRate",
    ROUND_VOTE_RECORDS = "round_voteRecords",
    ROUND_DELEGATES_VOTERS = "round_delegatesVoters",
    ROUND_VOTE_ACCOUNTS = "round_voteAccounts",
    ROUND_MAX_TX_COUNT = "round_maxTxCount",
    ROUND_MAX_BEGIN_BALANCE = "round_maxBeginBalance"
}
export declare const KEYPOINT_PACKAGER_INJECT_ARGS: {
    logger: symbol;
    checkpointRootPath: symbol;
};
