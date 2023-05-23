export declare abstract class _FlowControllerBase<C extends {
    send: (data: Uint8Array) => void;
}> implements BFChainDuplex.FlowController {
    protected readonly _onDataCallback: (data: Uint8Array) => void;
    constructor(_onDataCallback: (data: Uint8Array) => void);
    protected set _conn(c: C | undefined);
    protected _paused: boolean;
    get _dataCollection(): {
        type: COLLECTION_DATA_TYPE;
        data: Uint8Array;
    }[];
    send(data: Uint8Array): void;
    pause(): void;
    protected _resuming: boolean;
    resume(): void;
    get isDestroyed(): boolean;
    private _destroyed;
    destroy(): void;
}
export declare enum COLLECTION_DATA_TYPE {
    UP = 0,
    DOWN = 1
}
