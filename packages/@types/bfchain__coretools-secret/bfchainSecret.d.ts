import { Mnemonic, SECRET_LANGUAGE_TYPE } from "./helper";
export declare class BFChainSecret {
    private cryptoHelper;
    mnemonic: Mnemonic;
    constructor(cryptoHelper: BFChainCore.CryptoHelperInterface);
    isValidSecret(secret: string): Promise<boolean>;
    generatePassphrase(lang?: SECRET_LANGUAGE_TYPE, params?: any, divide?: string): Promise<string>;
}
