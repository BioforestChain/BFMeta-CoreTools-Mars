declare namespace BFChainGenesisBlock {
    type CHAIN_TYPE = import("./constants").CHAIN_TYPE;

    type BNID_TYPE = import("@bfchain/core").BNID_TYPE;

    type LANGUAGE_TYPE = import("@bfchain/secret").LANGUAGE_TYPE;

    type AccountPowInfoModel = {
        round: number;
        equity: string;
        txCount: number;
    };

    type GenerateBlockConfigOptins = {
        bnidType?: BNID_TYPE;
        chainType?: CHAIN_TYPE;
        useLocalSecret?: boolean;
        randomMagic?: boolean;
        secretLanguage?: LANGUAGE_TYPE;
    };

    type ConfigOptions = {
        bnidType?: BNID_TYPE;
        chainName?: string;
        chainAssetType?: string;
        blockPerRound?: number;
        forgeInterval?: import("./constants").FORGE_INTERVAL;
    };
}
