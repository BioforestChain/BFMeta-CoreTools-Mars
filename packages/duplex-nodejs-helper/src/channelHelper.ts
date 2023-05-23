import WebSocket from "ws";
import { UtilExceptionGenerator, Injectable, Inject, PromiseOut, cacheGetter } from "@bfchain/util";
import { ChainChannel, CHANNEL_ARGS, PeerInfoModel, Base58Helper } from "@bfchain/core";
import { DPL, SCHEME_ENTER_POINT_TYPE, getDuplexcafromChannelEndpoint } from "@bfchain/duplex";
import { DuplexToolkitHelper } from "./duplexToolkitHelper";
import { NetworkInterfaceHelper } from "./networkInterfaceHelper";
import { WebSocketFiberBase } from "./duplexToolkit/_WebSocketFiber";

const { ArgumentFormatException } = UtilExceptionGenerator("plugin", "server.webSocket");

/**
 * make an connection
 */
export class ChannelClient extends ChainChannel {
  /**节点信息 */
  public peerInfo = PeerInfoModel.fromObject({});
  /**socket对象 */
  private _socket!: WebSocket;
  get socket() {
    return this._socket;
  }
  set socket(v) {
    this._socket = v;
  }
  private _enable = false;
  /**节点是否可用 */
  get enable() {
    return this._enable;
  }
  set enable(v) {
    this._enable = v;
  }
  _channelClientId: PromiseOut<string> = new PromiseOut();
  get channelClientId() {
    return this._channelClientId;
  }
  isVerifySuccess = false;
  /**
   * 如果可以，读取`Duplexca`
   */
  toDuplexca() {
    return getDuplexcafromChannelEndpoint(this.endpoint);
  }

  get defaultReqOptions() {
    return {
      timeout: 4e4,
    } as BFChainCore.ChannelRequestOptions<any>;
  }

  /**
   * 强制获取
   */
  forceDuplexca(): BFChainDuplex.Duplexca {
    const duplexca = this.toDuplexca();
    if (!duplexca) {
      throw new ReferenceError();
    }
    return duplexca;
  }

  @cacheGetter
  private get peerScanMonitor() {
    return this.forceDuplexca().peerScanMonitor;
  }

  get maybeHeight() {
    let peerInfo = this.peerScanMonitor.getNearestPeerScanRes();
    let height = 1;
    if (peerInfo) {
      const chainChannel = peerInfo.localInfo.extendsInfoPackage.chainChannel;
      if (chainChannel) {
        height = chainChannel.height;
      }
    }
    return Math.max(this._maybeHeight, height);
  }

  get canQueryTransactions() {
    let peerInfo = this.peerScanMonitor.getNearestPeerScanRes();
    let canQueryTransactions = true;
    if (peerInfo) {
      const chainChannel = peerInfo.localInfo.extendsInfoPackage.chainChannel;
      if (chainChannel && chainChannel.interfaceStatus) {
        canQueryTransactions = chainChannel.interfaceStatus.onQueryTransaction || true;
      }
    }
    return canQueryTransactions === null || canQueryTransactions === undefined
      ? super.canQueryTransactions
      : canQueryTransactions;
  }
  get canQueryBlock() {
    let peerInfo = this.peerScanMonitor.getNearestPeerScanRes();
    let onQueryBlock = true;
    if (peerInfo) {
      const chainChannel = peerInfo.localInfo.extendsInfoPackage.chainChannel;
      if (chainChannel && chainChannel.interfaceStatus) {
        onQueryBlock = chainChannel.interfaceStatus.onQueryBlock || true;
      }
    }
    return onQueryBlock === null || onQueryBlock === undefined ? super.canQueryBlock : onQueryBlock;
  }
  get canBroadcastBlock() {
    let peerInfo = this.peerScanMonitor.getNearestPeerScanRes();
    let canBroadcastBlock = false;
    if (peerInfo) {
      const chainChannel = peerInfo.localInfo.extendsInfoPackage.chainChannel;
      if (chainChannel && chainChannel.interfaceStatus) {
        canBroadcastBlock = chainChannel.interfaceStatus.onNewBlock || false;
      }
    }
    return canBroadcastBlock === null || canBroadcastBlock === undefined
      ? super.canBroadcastBlock
      : canBroadcastBlock;
  }
  get canBroadcastTransaction() {
    let peerInfo = this.peerScanMonitor.getNearestPeerScanRes();
    let canBroadcastTransaction = false;
    if (peerInfo) {
      const chainChannel = peerInfo.localInfo.extendsInfoPackage.chainChannel;
      if (chainChannel && chainChannel.interfaceStatus) {
        canBroadcastTransaction = chainChannel.interfaceStatus.onNewTransaction || false;
      }
    }
    return canBroadcastTransaction === null || canBroadcastTransaction === undefined
      ? super.canBroadcastTransaction
      : canBroadcastTransaction;
  }
  get canIndexTransactions() {
    const peerInfo = this.peerScanMonitor.getNearestPeerScanRes();
    let onIndexTransactions = true;
    if (peerInfo) {
      const chainChannel = peerInfo.localInfo.extendsInfoPackage.chainChannel;
      if (chainChannel && chainChannel.interfaceStatus) {
        onIndexTransactions = chainChannel.interfaceStatus.onIndexTransaction || true;
      }
    }
    return onIndexTransactions || super.canIndexTransactions;
  }
  get onDownloadTransactions() {
    let peerInfo = this.peerScanMonitor.getNearestPeerScanRes();
    let onDownloadTransactions = false;
    if (peerInfo) {
      const chainChannel = peerInfo.localInfo.extendsInfoPackage.chainChannel;
      if (chainChannel && chainChannel.interfaceStatus) {
        onDownloadTransactions = chainChannel.interfaceStatus.onDownloadTransaction || false;
      }
    }
    return onDownloadTransactions === null || onDownloadTransactions === undefined
      ? super.canDownloadTransactions
      : onDownloadTransactions;
  }

  get blobSupportAlgorithms() {
    let peerInfo = this.peerScanMonitor.getNearestPeerScanRes();
    let blobSupportAlgorithms: BFChainCore.OpenBlobArgJSON.Algorithm[] = [];
    if (peerInfo) {
      const chainChannel = peerInfo.localInfo.extendsInfoPackage.chainChannel;
      if (chainChannel && chainChannel.interfaceStatus) {
        blobSupportAlgorithms = chainChannel.interfaceStatus.blobSupportAlgorithms;
      }
    }
    return blobSupportAlgorithms.length === 0 ? super.blobSupportAlgorithms : blobSupportAlgorithms;
  }

  mid = 6666;
  constructor(
    @Inject(CHANNEL_ARGS.ENDPOINT) endpoint: BFChainCore.ChannelEndpointInterface,
    private base58Helper: Base58Helper,
  ) {
    super(endpoint);
    this.address = "";
    const dpc = getDuplexcafromChannelEndpoint(endpoint);
    if (dpc) {
      this.base58Helper.encode(dpc.remoteMac).then((add) => {
        this._channelClientId.resolve(add);
        this.address = add;
      });
    }
  }

  async checkBlockSignature(signature: string) {}
}
export const DUPLEX_WEBSOCKET_SERVER_ARG = {
  SERVER_PORT: Symbol("server-port"),
};

@Injectable("bfchain-pc:channel-server")
export class ChannelServer {
  source?: PromiseOut<BFChainCoreTools.DuplexNodeJsHelper.WebSocketServerJSON>;
  constructor(
    private duplexToolkitHelper: DuplexToolkitHelper,
    private networkInterfaceHelper: NetworkInterfaceHelper,
  ) {}
  startServer(pool: BFChainDuplex.Pool, port = 8888) {
    if (this.source) {
      return this.source.promise;
    }
    const source = (this.source = new PromiseOut());
    console.debug("启动 nodejs websocket 服务节点");

    const host = this.networkInterfaceHelper.address;
    const wss = new WebSocket.Server({ port }, async () => {
      console.debug(`nodejs websocket 服务节点已启动：${wss.address()}`);
      const mac = pool.localMac;
      const lnsTrs = await this.duplexToolkitHelper.createLnsTransaction(mac, host);
      pool.configAddNetworkInterface(lnsTrs, mac);
      source.resolve({
        uri: `ws://${host}:${port}/`,
      });
    });
    wss.on("error", source.reject);

    wss.on("connection", async (ws, req) => {
      const dpl = new DPL({});
      const enterPoint = dpl.getEnterPoint();
      enterPoint.detail = ws.url;
      enterPoint.type = SCHEME_ENTER_POINT_TYPE.WS_LOCAL;
      console.debug(`connected by ${enterPoint.detail}`);
      /**
       * 包装并进行添加到池子中
       * @TODO 根据 pool 的容量, 来主动关闭连接,甚至要关闭掉端口的监听
       */
      const conn = new WebSocketLocalFiber(ws, pool, enterPoint);
      await pool.addFiber(conn);
    });

    return source.promise;
  }
}

/**
 * 数据通道，是连接池中真实与外部通讯的数据管道
 */
export class WebSocketLocalFiber extends WebSocketFiberBase implements BFChainDuplex.Fiber {
  constructor(
    ws: WebSocket,
    sourcePool: BFChainDuplex.Pool,
    enterPoint: BFChainDuplex.Model.EnterPointSchemeJSON,
  ) {
    super(sourcePool, enterPoint);

    const enterPointTransform = this._enterPoint;
    /// 校验类型
    if (
      enterPointTransform.type !== SCHEME_ENTER_POINT_TYPE.WS_LOCAL &&
      enterPointTransform.type !== SCHEME_ENTER_POINT_TYPE.WSS_LOCAL
    ) {
      throw new ArgumentFormatException();
    }

    this.ws = ws as any;
  }
}
