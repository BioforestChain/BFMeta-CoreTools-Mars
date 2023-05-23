import { FIBER_STATUS, Fiber, FiberDataEvent, FiberErrorEvent, FiberCloseEvent, FiberStatusEvent, FiberOpenEvent } from "@bfchain/duplex";
import { EnterPointSchemeModel, SCHEME_ENTER_POINT_TYPE } from "@bfchain/duplex-model";
import { DPLEnterPointSchemeTransform } from "@bfchain/duplex-dpl";
import { DuplexExceptionGenerator } from "@bfchain/duplex-exception";
import { _FlowControllerBase, COLLECTION_DATA_TYPE } from "./_FlowController";

const { ArgumentFormatException, IllegalStateException } = DuplexExceptionGenerator("duplexTookit", "_WebSocketFiber");

/**@TODO 这里的类型还是太过复杂 */
type MinWebSocket = Pick<WebSocket, "addEventListener" | "readyState" | "send" | "close">;

let eventDataReader = (data: any) => data;
if (typeof Blob !== "undefined") {
    eventDataReader = (data) => {
        const reader = new FileReader();
        if (data instanceof Blob) {
            reader.readAsArrayBuffer(data);
            return new Promise<ArrayBuffer>((resolve, reject) => {
                reader.onload = (ev) => {
                    if (ev.loaded === ev.total) {
                        resolve(new Uint8Array(reader.result as ArrayBuffer));
                    }
                };
                reader.onerror = reject;
            });
        }
        return data;
    };
}

/**
 * 数据通道，是连接池中真实与外部通讯的数据管道
 */
export abstract class WebSocketFiberBase extends Fiber implements BFChainDuplex.Fiber {
    constructor(sourcePool: BFChainDuplex.Pool, enterPoint: BFChainDuplex.Model.EnterPointSchemeJSON) {
        super(sourcePool);
        const enterPointTransform = new DPLEnterPointSchemeTransform(EnterPointSchemeModel.fromObject<EnterPointSchemeModel>(enterPoint));
        this._enterPoint = enterPointTransform;
        /**
         * 基于数据流控制器调控data事件的触发
         */
        this._flowController = new WebSocketFlowController(async (data) => {
            try {
                this.emit("data", new FiberDataEvent(await eventDataReader(data), this));
            } catch (err) {
                this.emit("error", new FiberErrorEvent(err, this));
            }
        });
    }
    protected _enterPoint: DPLEnterPointSchemeTransform;
    public get enterPoint() {
        return this._enterPoint;
    }

    protected _initWsConnection(wsConnection: MinWebSocket) {
        wsConnection.addEventListener("close", (ev) => {
            this.emit("close", new FiberCloseEvent(ev.code, ev.reason, this));
            /// closed
            this.emit("status", new FiberStatusEvent(this.status, this));
        });
        wsConnection.addEventListener("error", (ev) => {
            this.emit("error", new FiberErrorEvent(ev, this));
        });
        wsConnection.addEventListener("open", (ev) => {
            this.emit("open", new FiberOpenEvent(this));
            /// open
            this.emit("status", new FiberStatusEvent(this.status, this));
        });
        this._flowController.initWebSocket(wsConnection);
    }

    private _ws!: MinWebSocket;
    get ws() {
        return this._ws;
    }
    set ws(c) {
        if (this._ws) {
            throw new IllegalStateException();
        }
        this._ws = c;
        this._initWsConnection(c);
    }

    public get status(): FIBER_STATUS {
        switch (this.ws.readyState) {
            case 0:
                return FIBER_STATUS.CONNECTING;
            case 1:
                return FIBER_STATUS.OPEN;
            case 2:
                return FIBER_STATUS.CLOSING;
            default:
                // case 3:
                return FIBER_STATUS.CLOSED;
        }
    }

    /**数据流控制器 */
    protected _flowController: WebSocketFlowController;
    get flowController(): BFChainDuplex.FlowController {
        return this._flowController;
    }
    send(data: Uint8Array): void {
        this._flowController.send(data);
    }
    /**
     * 关闭连接
     * @param code
     * @param reason
     */
    close(code?: number, reason?: string): void {
        if (this._flowController.isDestroyed) {
            return;
        }
        if (typeof code === "number") {
            // 绕过 _flowController ，直接发送错误码
            this.ws.send(new Uint8Array([code]));
        }
        this.ws.close(code, reason);
        this._flowController.destroy();
        /// closing
        this.emit("status", new FiberStatusEvent(this.status, this));
    }
}

class WebSocketFlowController extends _FlowControllerBase<MinWebSocket> {
    initWebSocket(ws: MinWebSocket) {
        if (this._conn) {
            /// 不可重复初始化
            throw new IllegalStateException();
        }
        this._conn = ws;
        ws.addEventListener("message", (msgEv) => {
            if (this.isDestroyed) {
                return;
            }
            if (this._paused) {
                this._dataCollection.push({ type: COLLECTION_DATA_TYPE.DOWN, data: msgEv.data });
            } else {
                this._onDataCallback(msgEv.data);
            }
        });
    }
}
