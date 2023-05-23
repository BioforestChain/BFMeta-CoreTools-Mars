import { WebSocketFiberBase } from "./_WebSocketFiber";
export declare class WebSocketFiber extends WebSocketFiberBase implements BFChainDuplex.Fiber {
    constructor(sourcePool: BFChainDuplex.Pool, enterPoint: BFChainDuplex.Model.EnterPointSchemeJSON);
}
