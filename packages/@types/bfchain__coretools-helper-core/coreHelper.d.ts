/// <reference types="node" />
declare class CryptoHelper implements BFChainCore.CryptoHelperInterface {
    sha256(): BFChainCore.CryptoAsyncHash;
    sha256(data: BFChainUtil.BinaryLike): BFChainUtil.PromiseMaybe<Buffer>;
    md5(): BFChainCore.CryptoAsyncHash;
    md5(data: BFChainUtil.BinaryLike): BFChainUtil.PromiseMaybe<Buffer>;
    ripemd160(): BFChainCore.CryptoAsyncHash;
    ripemd160(data: BFChainUtil.BinaryLike): BFChainUtil.PromiseMaybe<Buffer>;
}
export declare const NodeJsCryptoHelper: CryptoHelper;
export declare const NodeJsKeypairHelper: BFChainCore.KeypairHelperInterface;
export declare const Ed2curveHelper: BFChainCore.Ed2curveHelperInterface;
export declare class CoreHelper {
    getBFChainCoreFactory(netType: string, genesisBlock: BFChainCore.BlockJSON<BFChainCore.GenesisBlockAssetJSON>): import("@bfchain/core").BFChainCore;
}
export {};
