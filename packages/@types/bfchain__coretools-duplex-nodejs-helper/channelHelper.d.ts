import WebSocket from "ws";
import { PromiseOut } from "@bfchain/util";
import { ChainChannel, PeerInfoModel, Base58Helper } from "@bfchain/core";
import { DuplexToolkitHelper } from "./duplexToolkitHelper";
import { NetworkInterfaceHelper } from "./networkInterfaceHelper";
import { WebSocketFiberBase } from "./duplexToolkit/_WebSocketFiber";
export declare class ChannelClient extends ChainChannel {
    private base58Helper;
    peerInfo: PeerInfoModel;
    private _socket;
    get socket(): WebSocket;
    set socket(v: WebSocket);
    private _enable;
    get enable(): boolean;
    set enable(v: boolean);
    _channelClientId: PromiseOut<string>;
    get channelClientId(): PromiseOut<string>;
    isVerifySuccess: boolean;
    toDuplexca(): BFChainDuplex.Duplexca | undefined;
    get defaultReqOptions(): BFChainCore.ChannelRequestOptions<any>;
    forceDuplexca(): BFChainDuplex.Duplexca;
    private get peerScanMonitor();
    get maybeHeight(): number;
    get canQueryTransactions(): boolean;
    get canQueryBlock(): boolean;
    get canBroadcastBlock(): boolean;
    get canBroadcastTransaction(): boolean;
    get canIndexTransactions(): true;
    get onDownloadTransactions(): boolean;
    get blobSupportAlgorithms(): readonly "SHA256"[];
    mid: number;
    constructor(endpoint: BFChainCore.ChannelEndpointInterface, base58Helper: Base58Helper);
    checkBlockSignature(signature: string): Promise<void>;
}
export declare const DUPLEX_WEBSOCKET_SERVER_ARG: {
    SERVER_PORT: symbol;
};
export declare class ChannelServer {
    private duplexToolkitHelper;
    private networkInterfaceHelper;
    source?: PromiseOut<BFChainCoreTools.DuplexNodeJsHelper.WebSocketServerJSON>;
    constructor(duplexToolkitHelper: DuplexToolkitHelper, networkInterfaceHelper: NetworkInterfaceHelper);
    startServer(pool: BFChainDuplex.Pool, port?: number): Promise<BFChainCoreTools.DuplexNodeJsHelper.WebSocketServerJSON>;
}
export declare class WebSocketLocalFiber extends WebSocketFiberBase implements BFChainDuplex.Fiber {
    constructor(ws: WebSocket, sourcePool: BFChainDuplex.Pool, enterPoint: BFChainDuplex.Model.EnterPointSchemeJSON);
}
