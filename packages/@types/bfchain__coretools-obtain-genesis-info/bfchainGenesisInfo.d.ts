import { GENESIS_INFO_FILE_SUFFIX } from "./genesisInfo.constants";
export declare class BFChainGenesisInfo {
    private __netType;
    private __chainName;
    private __chainAssetType;
    private __blockPerRound;
    private __forgeInterval;
    private __fileSuffix;
    private __core;
    constructor(options?: BFChainCoreTools.ConfigOptions);
    getGenesisBlockName(options: Pick<Required<BFChainCoreTools.ConfigOptions>, "bnidType" | "chainAssetType" | "blockPerRound" | "forgeInterval">): string;
    getGenesisBlockLicenseName(options: Pick<Required<BFChainCoreTools.ConfigOptions>, "bnidType" | "chainAssetType" | "blockPerRound" | "forgeInterval">): string;
    getGenesisBlockList(rootPath?: string): string[];
    private __readGenesisBlock;
    getGenesisBlockFile(genesisBlockName: string, rootPath?: string): Promise<BFChainCore.BlockJSON<BFChainCore.GenesisBlockAssetJSON>>;
    private __readGenesisBlockLicense;
    getGenesisInfo(rootPath?: string, suffix?: GENESIS_INFO_FILE_SUFFIX): Promise<{
        license: BFChainLicense.LicenseJSON;
        genesisBlock: BFChainCore.BlockJSON<BFChainCore.GenesisBlockAssetJSON>;
    }>;
}
