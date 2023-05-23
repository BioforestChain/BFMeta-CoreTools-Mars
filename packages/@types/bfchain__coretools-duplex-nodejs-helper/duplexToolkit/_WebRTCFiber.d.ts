import { FIBER_STATUS, Fiber } from "@bfchain/duplex";
import { DPLEnterPointSchemeTransform } from "@bfchain/duplex-dpl";
import { _FlowControllerBase } from "./_FlowController";
export declare abstract class WebRtcFiberBase extends Fiber implements BFChainDuplex.Fiber {
    constructor(sourcePool: BFChainDuplex.Pool, enterPoint: BFChainDuplex.Model.EnterPointSchemeJSON);
    protected _dataChannelHanlder(dataChannel: RTCDataChannel): RTCDataChannel;
    protected _peerConnection?: RTCPeerConnection;
    protected _dataChannel?: RTCDataChannel;
    private _closing;
    close(): void;
    private _enterPoint;
    get enterPoint(): DPLEnterPointSchemeTransform;
    readonly _flowController: WebRtcFlowController;
    get flowController(): BFChainDuplex.FlowController;
    send(data: Uint8Array): void;
    get status(): FIBER_STATUS;
}
export declare class WebRtcFlowController extends _FlowControllerBase<RTCDataChannel> {
    initDataChannel(dataChannel: RTCDataChannel): void;
}
