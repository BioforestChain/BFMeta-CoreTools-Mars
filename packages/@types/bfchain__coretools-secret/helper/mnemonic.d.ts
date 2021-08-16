/// <reference types="node" />
export declare class Mnemonic {
    private cryptoHelper;
    constructor(cryptoHelper: BFChainCore.CryptoHelperInterface);
    private baseHelper;
    fromSeed(seed: Buffer, wordlist: string[]): Promise<string>;
    private _getDictionary;
    private _belongsToWordlist;
    getRandomBuffer(size: number): Buffer;
    private _entropyChecksum;
    private _entropy2mnemonic;
    private _mnemonic;
    isValid(mnemonic: string, wordlist?: string[]): Promise<boolean>;
    generateMnemonic(data?: string | number | Buffer, wordlist?: string[]): Promise<string>;
}
