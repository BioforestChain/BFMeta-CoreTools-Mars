export declare class BaseHelper {
    getConfig(): {
        version: number;
        useLocalSecret: boolean;
        lang: string;
        "//useConfigUrl": string;
        useConfigUrl: boolean;
        url: string;
        subUrl: string;
        socketUrl: string;
        systemKey: string;
        port: number;
        subPort: number;
        chainName: string;
        assetType: string;
        magic: string;
        genesisSecret: string;
        genesisGeneratorsSecrets: string[];
        subchainGenesisSecret: string;
        subchainGeneratorsSecret: string[];
        othersSecret: string[];
        assetAbbreviation: string;
        subAssetAbbreviation: string;
    };
    shuffle(arr: any[]): any[];
    calcParityBit(magic: string): number;
    getRandomString(strLength: number): string;
    getRandomMagic(): string;
    getRandomDAppid(): string;
    getRandomAssetType(): string;
}
