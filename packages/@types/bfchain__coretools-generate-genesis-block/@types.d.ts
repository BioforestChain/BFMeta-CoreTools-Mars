declare namespace BFChainCoreTools {
    type SECRET_LANGUAGE_TYPE = import("@bfchain/coretools-secret").SECRET_LANGUAGE_TYPE;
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
        lang: SECRET_LANGUAGE_TYPE;
    };
    type GenerateBlockConfigOptins = {
        bnidType?: BNID_TYPE;
        useLocalSecret?: boolean;
        randomMagic?: boolean;
        beginEpochTime?: number;
        secretLanguage?: SECRET_LANGUAGE_TYPE;
        genesisSecret?: string;
        genesisDelegatesSecret?: string[];
        saveToFile?: boolean;
        tpowOfWorkExemptionBlocks?: number;
    };
    type BlockInfoModel = {
        chainName: string;
        assetType: string;
        magic: string;
        blockPerRound: number;
        forgeInterval: number;
        signature: string;
    };
}
