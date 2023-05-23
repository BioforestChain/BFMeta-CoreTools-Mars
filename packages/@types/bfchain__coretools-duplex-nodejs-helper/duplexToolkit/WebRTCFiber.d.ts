import { WebRtcFiberBase } from "./_WebRTCFiber";
export declare class WebRtcAnswerFiber extends WebRtcFiberBase {
    constructor(sourcePool: BFChainDuplex.Pool, enterPoint: BFChainDuplex.Model.EnterPointSchemeJSON, peerConnection: RTCPeerConnection, dataChannel: RTCDataChannel);
    afterInit(): Promise<void>;
    private _init;
    private _doAnswerConnect;
}
export declare class WebRtcOfferFiber extends WebRtcFiberBase {
    constructor(sourcePool: BFChainDuplex.Pool, enterPoint: BFChainDuplex.Model.EnterPointSchemeJSON, filber: BFChainDuplex.Fiber, connectionId: number);
    afterInit(): Promise<RTCSessionDescription | undefined>;
    private _init;
    private _doOfferConnect;
}
