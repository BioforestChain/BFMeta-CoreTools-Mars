import WebSocket from "ws";
import { WebSocketFiberBase } from "./_WebSocketFiber";
import { _FlowControllerBase } from "./_FlowController";

import { DuplexExceptionGenerator } from "@bfchain/duplex-exception";
const { ArgumentFormatException } = DuplexExceptionGenerator("duplexTookit", "WebSocketFiber");

/**
 * 数据通道，是连接池中真实与外部通讯的数据管道
 */
export class WebSocketFiber extends WebSocketFiberBase implements BFChainDuplex.Fiber {
    constructor(sourcePool: BFChainDuplex.Pool, enterPoint: BFChainDuplex.Model.EnterPointSchemeJSON) {
        super(sourcePool, enterPoint);

        const enterPointTransform = this._enterPoint;

        const url = enterPointTransform.getWebScocketUrl();
        /// 校验类型
        if (!url) {
            throw new ArgumentFormatException();
        }

        const wsConnection = new WebSocket(url, enterPointTransform.getWebSocketArguments().subProtocols);
        this.ws = wsConnection as any;
    }
}
