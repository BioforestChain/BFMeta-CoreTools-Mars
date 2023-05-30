import { Injectable, EventEmitterPro, Inject, sleep, ModuleStroge, Resolve } from "@bfchain/util";
import { ConfigHelper, ChainTimeHelper, ChannelCore, Base58Helper } from "@bfchain/core";
import { SCHEME_ENTER_POINT_TYPE, getDuplexcafromChannelEndpoint } from "@bfchain/duplex";

export const PEER_FILTER_ARGS = {
  POOL: Symbol("Pool"),
  DUPLEXHANDLER_REGSTER: Symbol("DuplexHanlderRegister"),
  CHAINCHANNEL_TIMEOUT: Symbol("chainchannel_timeout"),
  BEGIN_SEARCH_TIMEOUT: Symbol("begin_search_timeout"),
};

@Injectable()
export class BFChainPeer {
  constructor(private _moduleMap: ModuleStroge) {}
  createPeerFilter(
    pool: BFChainDuplex.Pool,
    chainChannelRegister?: (
      endpoint: BFChainCore.ChannelEndpointInterface<Uint8Array>,
    ) => BFChainCoreTools.DuplexNodeJsHelper.ChainChannelPC,
  ) {
    return Resolve(
      PeerFilter,
      new ModuleStroge(
        [
          [PEER_FILTER_ARGS.POOL, pool],
          [PEER_FILTER_ARGS.DUPLEXHANDLER_REGSTER, chainChannelRegister],
        ],
        this._moduleMap,
      ),
    );
  }
}

export function BFChainPeerFactory(moduleMap: ModuleStroge) {
  return Resolve(BFChainPeer, moduleMap);
}

export class PeerFilter extends EventEmitterPro<BFChainCoreTools.DuplexNodeJsHelper.PeerScannerEvents> {
  @Inject("bfchain-pc:peer-controller")
  private __PeerSearcher!: import("./").PeerSearcher;
  constructor(
    @Inject(PEER_FILTER_ARGS.POOL)
    public readonly pool: BFChainDuplex.Pool,
    @Inject(PEER_FILTER_ARGS.DUPLEXHANDLER_REGSTER, { optional: true })
    public readonly chainChannelRegister = (endpoint: BFChainCore.ChannelEndpointInterface) =>
      this._channelCore.registryChannel(
        endpoint,
      ) as BFChainCoreTools.DuplexNodeJsHelper.ChainChannelPC,
    private _config: ConfigHelper,
    private _timeHelper: ChainTimeHelper,
    private _channelCore: ChannelCore,
    @Inject(PEER_FILTER_ARGS.CHAINCHANNEL_TIMEOUT, { optional: true })
    private __chainChannelTimeout: number = 5000,
    @Inject(PEER_FILTER_ARGS.BEGIN_SEARCH_TIMEOUT, { optional: true })
    private __beginSearchTimeout: number = 1000,
    @Inject("blockGetterHelper", { dynamics: true })
    private __blockGetterHelper: BFChainCore.BlockGetterHelperInterface,
    private _base58Helper: Base58Helper,
  ) {
    super();
  }
  /**
   * 当前共识的终点高度
   */
  private __isVerify = false;
  private __startSearchPeers = false;

  /**
   * 验证节点是否可信,并加入到可信节点的内存中
   * @param unknowPeer 验证节点
   */
  private async __verifyUnknowPeer(
    unknowPeer: BFChainCoreTools.DuplexNodeJsHelper.ChainChannelWithOriginModel,
  ) {
    try {
      const result = await this.__compareBlockSignature(unknowPeer);
      if (result) {
        this.__addSearchResultItem(unknowPeer);
      }
      return result;
    } catch (error) {
      this.__removeSearchResultItem(unknowPeer);
      return false;
    }
  }

  private async __compareBlockSignature(
    unknowPeer: BFChainCoreTools.DuplexNodeJsHelper.ChainChannelWithOriginModel,
  ) {
    let isSame = false;
    const block = await this.__blockGetterHelper.getBlockByHeight(unknowPeer.height);
    if (!block) throw new Error(`should not happen block${unknowPeer.height}`);
    const returnBlock = await this.__retryToGetBlockByHeight(
      unknowPeer.chainChannel,
      unknowPeer.height,
    );
    if (!returnBlock) {
      console.warn(`verifyPeer时没有获取到指定高度的节点${unknowPeer.height}`);
    }
    if (block.signature === returnBlock.block.signature) {
      isSame = true;
    } else {
      console.warn(
        `${block.signature} !== ${returnBlock.block.signature} 区块${unknowPeer.height} id不一致 `,
      );
    }
    return isSame;
  }

  /**
   * v4版本节点扫描。使用异步迭代器
   * 1、通过dpcPool获取迭代器,持续扫描节点当有新的节点进入时会触发迭代,根据dpc生成一个chainChannelWithOrigin并验证其创世块与magic是否和本地一致。
   * 2、如果一致,则触发checkPeer事件
   * 3、判断节点高度是不是比当时共识的终点高度高，如果是，则等待上次共识结束，并加入到共识队列中。
   * checkPeer事件: 如遇哦有可信节点直接验证，如果没有，就加入到未知节点的map中。
   *
   */
  async searchPeers() {
    if (this.__startSearchPeers) {
      return;
    }
    this.__startSearchPeers = true;
    this.emit("startScan");
    const looper = this.pool.job.autoConnect.keepGetActiveDuplexca({ skipBridgeLiber: true });
    this.on("checkPeer", async (peer) => {
      const result = await this.__verifyUnknowPeer(peer);
      if (result) {
        this.__emitBootstrapPeerFilter();
      }
    });
    this._timeHelper.setTimeout(() => {
      // 如果30秒没有任何节点进入,且没有在验证状态,则直接触发让程序先启动
      if (this.__isVerify === false) {
        this.emit("bootstrapPeerFilter");
      }
    }, this.__beginSearchTimeout);
    for await (const dpc of looper) {
      if (dpc.dpl.enterPoint.type === SCHEME_ENTER_POINT_TYPE.LOCAL) {
        continue;
      }
    }
  }

  private hasBeenEmit = false;
  private __emitBootstrapPeerFilter() {
    if (this.hasBeenEmit === false) {
      this.emit("bootstrapPeerFilter");
      this.hasBeenEmit = true;
    }
  }
  private async __retryToGetBlockByHeight(
    chainChannel: BFChainCoreTools.DuplexNodeJsHelper.ChainChannelPC,
    height: number,
  ) {
    const duplexca = getDuplexcafromChannelEndpoint(chainChannel.endpoint);
    const remoteMac = duplexca && (await this._base58Helper.encode(duplexca.remoteMac));
    let times = 0;
    do {
      try {
        if (!height) {
          console.log(`出bug了 记录一下 ${height}`);
          console.trace();
        }
        const { someBlock, status } = await chainChannel.queryBlock(
          { height },
          { timeout: this.__chainChannelTimeout },
        );
        if (someBlock) {
          return someBlock;
        } else {
          throw new Error(`status: ${status}. cant no get ${height} of ${remoteMac}`);
        }
      } catch (err) {
        times++;
        await sleep(2000);
        if (times >= 3) {
          console.info(`query block retry ${times} ${remoteMac} ${chainChannel.maybeHeight} `);
          throw err;
        }
      }
    } while (true);
  }

  private __getPeerInfo(chainChannel: BFChainCoreTools.DuplexNodeJsHelper.ChainChannelPC) {
    const peerInfo = getDuplexcafromChannelEndpoint(
      chainChannel.endpoint,
    )!.peerScanMonitor.getPeerScanRes({ autoRequest: true });
    return peerInfo;
  }

  /**
   * 增加一个可信节点到map中
   * @param peer
   */
  private __addSearchResultItem(
    peer: BFChainCoreTools.DuplexNodeJsHelper.ChainChannelWithOriginModel,
  ) {
    this.emit("connectedPeer", { peer, verifySuccess: true });
  }

  /**
   * 将一个可信节点remove
   * @param peer
   */
  private __removeSearchResultItem(
    peer: BFChainCoreTools.DuplexNodeJsHelper.ChainChannelWithOriginModel,
  ) {
    this.emit("removePeer", peer);
  }
}
