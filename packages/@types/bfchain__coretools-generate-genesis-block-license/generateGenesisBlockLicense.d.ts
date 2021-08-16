export declare class GenerateGenesisBlockLicense {
    private __licenseConfig;
    private __licenseSecret;
    private __assetType;
    private __blockPerRound;
    private __forgeInterval;
    private __saveToFile;
    private __netType;
    private __keypairJson;
    constructor(options: BFChainCoreTools.LicenseConfigOptions, blockInfo: BFChainCoreTools.BlockInfoModel, netType: string);
    createLicense(licenseConfig?: BFChainLicense.LicenseJSON, licenseSecret?: string): Promise<BFChainLicense.LicenseJSON>;
    getKeypairJson(): Promise<{
        secret: string;
        secretKey: string;
        publicKey: string;
    }>;
}
