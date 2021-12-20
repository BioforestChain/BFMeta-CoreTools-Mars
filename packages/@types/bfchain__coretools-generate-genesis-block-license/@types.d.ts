declare namespace BFChainCoreTools {
    type BlockInfoModel = {
        chainName: string;
        assetType: string;
        magic: string;
        blockPerRound: number;
        forgeInterval: number;
        signature: string;
    };
    type LicenseConfigOptions = {
        companyName?: string;
        creditNum?: string;
        companyLocation?: string;
        licenseExpiredHeight?: string;
        maxPeerNum?: string;
        maxTPS?: string;
        transactionRange?: import("@bfchain/core").TRANSACTION_TYPES_BASE[];
        assetRange?: string[];
        licenseSecret: string;
        saveToFile?: boolean;
    };
}
