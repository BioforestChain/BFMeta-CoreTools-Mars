import { EventEmitterPro, ModuleStroge } from "@bfchain/util";
import { ConfigHelper, ChainTimeHelper, ChannelCore, Base58Helper } from "@bfchain/core";
export declare const PEER_FILTER_ARGS: {
    POOL: symbol;
    DUPLEXHANDLER_REGSTER: symbol;
    CHAINCHANNEL_TIMEOUT: symbol;
    BEGIN_SEARCH_TIMEOUT: symbol;
};
export declare class BFChainPeer {
    private _moduleMap;
    constructor(_moduleMap: ModuleStroge);
    createPeerFilter(pool: BFChainDuplex.Pool, chainChannelRegister?: (endpoint: BFChainCore.ChannelEndpointInterface<Uint8Array>) => BFChainCoreTools.DuplexNodeJsHelper.ChainChannelPC): PeerFilter;
}
export declare function BFChainPeerFactory(moduleMap: ModuleStroge): BFChainPeer;
export declare class PeerFilter extends EventEmitterPro<BFChainCoreTools.DuplexNodeJsHelper.PeerScannerEvents> {
    readonly pool: BFChainDuplex.Pool;
    readonly chainChannelRegister: (endpoint: BFChainCore.ChannelEndpointInterface) => BFChainCoreTools.DuplexNodeJsHelper.ChainChannelPC;
    private _config;
    private _timeHelper;
    private _channelCore;
    private __chainChannelTimeout;
    private __beginSearchTimeout;
    private __blockGetterHelper;
    private _base58Helper;
    private __PeerSearcher;
    constructor(pool: BFChainDuplex.Pool, chainChannelRegister: (endpoint: BFChainCore.ChannelEndpointInterface) => BFChainCoreTools.DuplexNodeJsHelper.ChainChannelPC, _config: ConfigHelper, _timeHelper: ChainTimeHelper, _channelCore: ChannelCore, __chainChannelTimeout: number, __beginSearchTimeout: number, __blockGetterHelper: BFChainCore.BlockGetterHelperInterface, _base58Helper: Base58Helper);
    private __isVerify;
    private __startSearchPeers;
    private __verifyUnknowPeer;
    private __compareBlockSignature;
    searchPeers(): Promise<void>;
    private hasBeenEmit;
    private __emitBootstrapPeerFilter;
    private __retryToGetBlockByHeight;
    private __getPeerInfo;
    private __addSearchResultItem;
    private __removeSearchResultItem;
}
