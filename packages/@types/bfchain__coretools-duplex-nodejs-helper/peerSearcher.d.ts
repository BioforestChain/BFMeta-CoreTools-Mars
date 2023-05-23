/// <reference types="node" />
import { BFChainPeer, PeerFilter } from "./peerFilterHelper";
import { ChannelClient, ChannelServer } from "./channelHelper";
import { ChannelCore, BFChainCore } from "@bfchain/core";
import { BFChainDuplex, LNSChannelBrowser } from "@bfchain/duplex";
import { NetworkInterfaceHelper } from "./networkInterfaceHelper";
import { DuplexToolkitHelper } from "./duplexToolkitHelper";
import { DuplexInstallEvents } from "./duplexInstallEvents";
export declare const PEER_DUPLEX_HANDLER_ARGS: {
    MID: symbol;
    NET_INTERFACE_ID_SYMBOL: symbol;
};
export declare const PEER_SEARCHER_ARGS: {
    ADDRESS: symbol;
    PEERFILTER_OPTS: symbol;
    SERVER_PORT: symbol;
};
export declare class PeerSearcher {
    readonly address: string;
    readonly serverPort: number;
    private __duplexToolkitHelper;
    private __bfchainDuplex;
    private __duplexCore;
    private __channelServer;
    private _networkInterfaceHelper;
    private duplexInstallEvents;
    bfchainCore: BFChainCore;
    private _dpcPool?;
    peerFilter: PeerFilter;
    private _macHelper;
    getIdentifyHash(address: string, hashLen?: number): Buffer | Promise<BFChainUtil.Buffer>;
    getDPCPool(): BFChainDuplex.Pool;
    private _bfchainPeer?;
    getBFChainPeer(): BFChainPeer;
    constructor(address: string, serverPort: number, __duplexToolkitHelper: DuplexToolkitHelper, __bfchainDuplex: BFChainDuplex, __duplexCore: ChannelCore, __channelServer: ChannelServer, _networkInterfaceHelper: NetworkInterfaceHelper, duplexInstallEvents: DuplexInstallEvents, bfchainCore: BFChainCore);
    private _ENDPOINT_PEERDUPLEXHANLDER_WM;
    createChainChannelFromDuplexEndpoint(duplexEndpoint: BFChainCore.ChannelEndpointInterface, netInterfaceId: string, timeout?: number): ChannelClient;
    private _EP_LNSCB_WM;
    createLNSChannelFromDuplexEndpoint(duplexEndpoint: BFChainCore.ChannelEndpointInterface): LNSChannelBrowser;
    private __makeUrlToRow;
    private __addToPeerTableByRow;
    activeConn: string[];
    private __initPeerScan;
    private __isSearching;
    searchPeers(serverPort?: number): Promise<void>;
    outbing(uri: string, timeout?: number): Promise<ChannelClient>;
}
