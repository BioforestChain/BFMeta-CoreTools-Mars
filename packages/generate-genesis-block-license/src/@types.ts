declare namespace BFChainCoreTools {
  type LicenseConfigOptions = {
    companyName?: string;
    creditNum?: string;
    companyLocation?: string;
    licenseExpiredHeight?: number;
    maxPeerNum?: number;
    maxTPS?: number;
    transactionRange?: import("@bfchain/core").TRANSACTION_TYPES_BASE[];
    licenseSecret: string;
  };
}
