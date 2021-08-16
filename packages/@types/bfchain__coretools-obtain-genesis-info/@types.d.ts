declare namespace BFChainCoreTools {
    type ConfigOptions = {
        bnidType?: BNID_TYPE;
        chainName?: string;
        chainAssetType?: string;
        blockPerRound?: number;
        forgeInterval?: number;
        fileSuffix?: import("./genesisInfo.constants").GENESIS_INFO_FILE_SUFFIX;
    };
}
