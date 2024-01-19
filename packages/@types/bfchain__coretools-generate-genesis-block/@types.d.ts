declare namespace BFChainCoreTools {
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
        generatorsSecret?: string[];
        lang: BFChainCoreTools.SECRET_LANGUAGE_TYPE;
    };
    type GenerateBlockConfigOptins = {
        bnidType?: BNID_TYPE;
        useLocalSecret?: boolean;
        randomMagic?: boolean;
        beginEpochTime?: number;
        secretLanguage?: BFChainCoreTools.SECRET_LANGUAGE_TYPE;
        genesisSecret?: string;
        genesisGeneratorsSecret?: string[];
        saveToFile?: boolean;
    };
}
