import { FIBER_STATUS, Fiber, FiberDataEvent, FiberErrorEvent, FiberCloseEvent, FiberStatusEvent, FiberOpenEvent } from "@bfchain/duplex";
import { EnterPointSchemeModel, SCHEME_ENTER_POINT_TYPE } from "@bfchain/duplex-model";
import { DPLEnterPointSchemeTransform } from "@bfchain/duplex-dpl";
import { _FlowControllerBase, COLLECTION_DATA_TYPE } from "./_FlowController";

import { DuplexExceptionGenerator } from "@bfchain/duplex-exception";

const { IllegalStateException, ArgumentIllegalException, ArgumentFormatException, AbortException, success } = DuplexExceptionGenerator("core", "_WebRtcFiber");

/**
 * 数据通道，是连接池中真实与外部通讯的数据管道
 */
export abstract class WebRtcFiberBase extends Fiber implements BFChainDuplex.Fiber {
    constructor(sourcePool: BFChainDuplex.Pool, enterPoint: BFChainDuplex.Model.EnterPointSchemeJSON) {
        super(sourcePool);
        const enterPointTransform = new DPLEnterPointSchemeTransform(EnterPointSchemeModel.fromObject<EnterPointSchemeModel>(enterPoint));
        /// 校验类型
        if ((enterPointTransform.type & SCHEME_ENTER_POINT_TYPE.SOME_WEBRTC) === 0) {
            throw new ArgumentFormatException();
        }
        this._enterPoint = enterPointTransform;
    }

    protected _dataChannelHanlder(dataChannel: RTCDataChannel) {
        this._dataChannel = dataChannel;
        if (this._closing) {
            dataChannel.close();
        }
        if (dataChannel.readyState === "open") {
            this._flowController.initDataChannel(dataChannel);
            this.emit("open", new FiberOpenEvent(this));
            this.emit("status", new FiberStatusEvent(this.status, this));
        } else {
            const dataChannelGC = () => {
                dataChannel.removeEventListener("open", onopen);
            };
            const onopen = () => {
                dataChannelGC();
                success("data channel opend:[%s](%d)", dataChannel.label, dataChannel.id);
                this._flowController.initDataChannel(dataChannel);
                this.emit("open", new FiberOpenEvent(this));
                this.emit("status", new FiberStatusEvent(this.status, this));
            };
            dataChannel.addEventListener("open", onopen);
        }
        dataChannel.addEventListener("error", (ev) => {
            this.emit("error", new FiberErrorEvent(ev, this));
        });
        dataChannel.addEventListener("close", (ev) => {
            this.emit("close", new FiberCloseEvent(0, undefined, this));
            /// closed
            this.emit("status", new FiberStatusEvent(this.status, this));
        });
        return dataChannel;
    }

    protected _peerConnection?: RTCPeerConnection;
    protected _dataChannel?: RTCDataChannel;

    /**数据通道是否关闭 */
    private _closing = false;
    close() {
        this._closing = true;
        if (this._dataChannel) {
            this._dataChannel.close();
        }
    }

    private _enterPoint: DPLEnterPointSchemeTransform;
    public get enterPoint() {
        return this._enterPoint;
    }

    /**数据流控制器 */
    readonly _flowController = new WebRtcFlowController((data) => {
        try {
            this.emit("data", new FiberDataEvent(data, this));
        } catch (err) {
            this.emit("error", new FiberErrorEvent(err, this));
        }
    });
    get flowController(): BFChainDuplex.FlowController {
        return this._flowController;
    }
    send(data: Uint8Array): void {
        this._flowController.send(data);
    }
    public get status(): FIBER_STATUS {
        if (this._dataChannel) {
            switch (this._dataChannel.readyState) {
                case "connecting":
                    return FIBER_STATUS.CONNECTING;
                case "open":
                    return FIBER_STATUS.OPEN;
                case "closing":
                    return FIBER_STATUS.CLOSING;
                case "closed":
                    return FIBER_STATUS.CLOSED;
            }
        }
        if (this._closing) {
            return FIBER_STATUS.CLOSING;
        }
        return FIBER_STATUS.CONNECTING;
    }
}

export class WebRtcFlowController extends _FlowControllerBase<RTCDataChannel> {
    initDataChannel(dataChannel: RTCDataChannel) {
        if (this._conn) {
            /// 不可重复初始化
            throw new IllegalStateException();
        }
        this._conn = dataChannel;
        dataChannel.addEventListener("message", (msgEv) => {
            const data = new Uint8Array(msgEv.data);
            if (this._paused) {
                this._dataCollection.push({
                    type: COLLECTION_DATA_TYPE.DOWN,
                    data,
                });
            } else {
                this._onDataCallback(data);
            }
        });
    }
}
