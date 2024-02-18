export declare const enum MEMORY_FLAG {
    MEMINFO = "memInfo",
    MEMFORTEMP = "memForTemp",
    MEMTICK = "memTick",
    USELESS = "useless"
}
export declare const enum ACCOUNT_MEMORY_STORAGE_KEYS {
    MEMINFO_GENERATOR_MAP = "memInfo_generatorMap",
    MEMINFO_SHARE_HOLDER_MAP = "meminfo_shareHolderMap",
    MEMINFO_ACCOUNTS_INFOS = "memInfo_accountsInfos",
    MEMINFO_ACCOUNTS_FROZEN_ASSETS = "memInfo_accountsFrozenAssets",
    MEMINFO_DELETED_FROZEN_ASSETS = "memInfo_deletedFrozenAssets",
    MEMINFO_GIFT_FROZEN_ASSETS_MAP = "memInfo_giftFrozenAssetsMap",
    MEMINFO_TRUST_FROZEN_ASSETS_MAP = "memInfo_trustFrozenAssetsMap",
    MEMINFO_STAKE_FROZEN_ASSETS_MAP = "memInfo_stakeFrozenAssetsMap",
    MEMINFO_ENTITY_FROZEN_ASSETS_MAP = "memInfo_entityFrozenAssetsMap",
    MEMINFO_EXCHANGE_FROZEN_ASSETS_MAP = "memInfo_exchangeFrozenAssetsMap"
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
    MEMTEMP_MEM_ENTITY_FACTORY = "memTemp_memEntityFactory",
    MEMTEMP_MEM_ENTITY = "memTemp_memEntity",
    MEMTEMP_MEM_MIGRATE_CERTIFICATE = "memTemp_memMigrateCertificate",
    MEMTEMP_MEM_DELETED_ENTITIES = "memInfo_deletedEntities",
    MEMTEMP_MEM_CERTIFICATE = "memTemp_memCertificate"
}
export declare const KEYPOINT_PACKAGER_INJECT_ARGS: {
    logger: symbol;
    checkpointRootPath: symbol;
};
