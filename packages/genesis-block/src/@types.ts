declare namespace BFChainCoreTools {
  type CHAIN_TYPE = import("./helper/constants").CHAIN_TYPE;

  type BNID_TYPE = import("@bfchain/core").BNID_TYPE;

  type LANGUAGE_TYPE = import("@bfchain/coretools-secret").LANGUAGE_TYPE;

  type AccountModel = {
    address?: string;
    secret: string;
    publicKey?: string;
    secondSecret?: string;
    secondPublicKey?: string;
    username?: string;
  };

  type GenerateBlockArgv = {
    genesisSecret?: string;
    delegatesSecret?: string[];
    lang: string;
  };

  type GenerateBlockConfigOptins = {
    bnidType?: BNID_TYPE;
    chainType?: CHAIN_TYPE;
    useLocalSecret?: boolean;
    randomMagic?: boolean;
    secretLanguage?: LANGUAGE_TYPE;
  };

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

  type BlockInfoModel = {
    magic: string;
    assetType: string;
    blockPerRound: number;
    forgeInterval: number;
    signature: string;
  };

  type ConfigOptions = {
    bnidType?: BNID_TYPE;
    chainName?: string;
    chainAssetType?: string;
    blockPerRound?: number;
    forgeInterval?: import("./helper/constants").FORGE_INTERVAL;
  };
}
