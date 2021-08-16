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
        delegatesSecret: string[];
        subchainGenesisSecret: string;
        subchainDelegatesSecret: string[];
        othersSecret: string[];
        assetAbbreviation: string;
        subAssetAbbreviation: string;
    };
    getBFChainCoreFactory(netType: string, genesisBlock: BFChainCore.BlockJSON<BFChainCore.GenesisBlockAssetJSON>): import("@bfchain/core").BFChainCore;
    shuffle(arr: any[]): any[];
    calcParityBit(magic: string): number;
    getRandomString(strLength: number): string;
    getRandomMagic(): string;
    getRandomDAppid(): string;
    getRandomAssetType(): string;
}
