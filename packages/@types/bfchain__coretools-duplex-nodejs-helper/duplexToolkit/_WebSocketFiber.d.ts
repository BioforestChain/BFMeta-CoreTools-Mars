import { FIBER_STATUS, Fiber } from "@bfchain/duplex";
import { DPLEnterPointSchemeTransform } from "@bfchain/duplex-dpl";
import { _FlowControllerBase } from "./_FlowController";
declare type MinWebSocket = Pick<WebSocket, "addEventListener" | "readyState" | "send" | "close">;
export declare abstract class WebSocketFiberBase extends Fiber implements BFChainDuplex.Fiber {
    constructor(sourcePool: BFChainDuplex.Pool, enterPoint: BFChainDuplex.Model.EnterPointSchemeJSON);
    protected _enterPoint: DPLEnterPointSchemeTransform;
    get enterPoint(): DPLEnterPointSchemeTransform;
    protected _initWsConnection(wsConnection: MinWebSocket): void;
    private _ws;
    get ws(): MinWebSocket;
    set ws(c: MinWebSocket);
    get status(): FIBER_STATUS;
    protected _flowController: WebSocketFlowController;
    get flowController(): BFChainDuplex.FlowController;
    send(data: Uint8Array): void;
    close(code?: number, reason?: string): void;
}
declare class WebSocketFlowController extends _FlowControllerBase<MinWebSocket> {
    initWebSocket(ws: MinWebSocket): void;
}
export {};
