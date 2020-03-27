declare namespace BFChainCoreTools {
  type CHAIN_TYPE = import("./helper/constants").CHAIN_TYPE;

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
    lang: LANGUAGE_TYPE;
  };

  type GenerateBlockConfigOptins = {
    bnidType?: BNID_TYPE;
    chainType?: CHAIN_TYPE;
    useLocalSecret?: boolean;
    randomMagic?: boolean;
    secretLanguage?: LANGUAGE_TYPE;
    genesisSecret?: string;
    genesisDelegatesSecret?: string[];
    saveToFile?: boolean;
  };

  type BlockInfoModel = {
    magic: string;
    assetType: string;
    blockPerRound: number;
    forgeInterval: number;
    signature: string;
  };
}
