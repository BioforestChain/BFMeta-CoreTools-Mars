import { cacheGetter } from "@bfchain/util";
import { DuplexExceptionGenerator } from "@bfchain/duplex-exception";

const { IllegalStateException } = DuplexExceptionGenerator("core", "WebRtcDataChannelFiber");

export abstract class _FlowControllerBase<C extends { send: (data: Uint8Array) => void }> implements BFChainDuplex.FlowController {
    constructor(protected readonly _onDataCallback: (data: Uint8Array) => void) {}
    // private __conn?: C;
    // protected get _conn() {
    //   return this.__conn;
    // }
    protected set _conn(c: C | undefined) {
        Object.defineProperty(this, "_conn", {
            value: c,
            configurable: true,
            enumerable: true,
        });
        if (this._resuming) {
            this.resume();
        }
    }
    /**
     * 默认暂停
     */
    protected _paused = true;

    @cacheGetter
    get _dataCollection() {
        return [] as { type: COLLECTION_DATA_TYPE; data: Uint8Array }[];
    }
    /**发送数据 */
    send(data: Uint8Array) {
        if (this._paused) {
            this._dataCollection.push({ type: COLLECTION_DATA_TYPE.UP, data });
        } else {
            if (!this._conn) {
                throw new IllegalStateException();
            }
            this._conn.send(data);
        }
    }

    pause(): void {
        this._paused = true;
    }

    protected _resuming = false;
    resume(): void {
        if (this._paused) {
            this._resuming = true;
            const { _conn } = this;
            if (!_conn) {
                return;
            }
            this._paused = false;
            this._resuming = false;
            /**
             * @TODO 根据数据类型进行适当的冗余合并
             */
            for (const { type, data } of this._dataCollection) {
                if (type === COLLECTION_DATA_TYPE.DOWN) {
                    this._onDataCallback(data);
                } else if (type === COLLECTION_DATA_TYPE.UP) {
                    _conn.send(data);
                }
            }
            this._dataCollection.length = 0;
        }
    }
    get isDestroyed() {
        return this._destroyed;
    }
    private _destroyed = false;
    destroy() {
        this._destroyed = true;
        this._paused = true;
        this._dataCollection.length = 0;
        Object.freeze(this._dataCollection);
        this.send = () => {
            throw new IllegalStateException("connection be destoryed.");
        };
        this.resume = () => {
            throw new IllegalStateException("connection be destoryed.");
        };
    }
}
export enum COLLECTION_DATA_TYPE {
    UP,
    DOWN,
}
