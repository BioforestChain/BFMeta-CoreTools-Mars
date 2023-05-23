declare namespace BFChainCoreTools {
  namespace DuplexNodeJsHelper {
    interface DuplexServerInterface<T> {
      source?: import("@bfchain/util").PromiseOut<T>;
      startServer(): Promise<T>;
    }

    interface DuplexWebRTCStunServerInterface
      extends DuplexServerInterface<BFChainDuplex.Model.PeerSTUNServiceInfoJSON[]> {}

    type WebSocketServerJSON = {
      /**用于连接ws的URL */
      uri: string;
      /**子协议 */
      protocols?: string | string[];
    };

    type PeerScanInterfaceStatus = Partial<BFChainDuplex.Model.INTERFACESTATUSJSON>;

    interface ChainChannelPC extends BFChainCore.ChainChannel {
      /**netInterface Id
       * 每一个节点都可以当成一张网卡来使用
       */
      // readonly nid: string;
      readonly mid: number;
      isVerifySuccess: boolean;
      /**节点是否可用 */
      enable: boolean;
      address: string;
      /**
       * 如果可以，读取`Duplexca`
       */
      toDuplexca(): BFChainDuplex.Duplexca | undefined;
      /**
       * 强制获取
       */
      forceDuplexca(): BFChainDuplex.Duplexca;
      checkBlockSignature(signature: string): Promise<void>;
      // /**
      //  * 如果节点可以同步了，那么触发回调
      //  * 这里需要传入中断器避免异步死循环
      //  */
      // afterEnableSync(
      //     aborter: BFChainUtil.Aborter
      // ): Promise<
      //     | import("@bfchain/duplex").BLOCKCHAIN_SYNC_TACTICS.ENABLED
      //     | import("@bfchain/duplex").BLOCKCHAIN_SYNC_TACTICS.MAY_BE_BUSY
      //     | import("@bfchain/duplex").BLOCKCHAIN_SYNC_TACTICS.BUSY
      // >;
      // /**
      //  * 如果节点不可同步（连接关闭、发觉共识异常、数据回滚等），那么触发回调
      //  */
      // afterDisableSync(aborter: BFChainUtil.Aborter): Promise<void>;
    }

    interface ChainChannelWithOriginModel {
      delay: number;
      height: number;
      lastUpdateTime: number;
      lastUpdateTimestamp: number;
      chainChannel: ChainChannelPC;
    }

    type PeerScannerEvents = {
      /**开始搜索节点 */
      startScan: [];
      /**完成搜索节点 */
      finishScan: [];
      /**添加已连接节点 */
      connectedPeer: [{ peer: ChainChannelWithOriginModel; verifySuccess: boolean }];
      removePeer: [ChainChannelWithOriginModel];
      checkPeer: [ChainChannelWithOriginModel];
      bootstrapPeerFilter: [];
    };

    type PeerScanEventModel = {
      onNewTransactionCome: [import("@bfchain/core").Transaction];
      onNewBlockCome: [BFChainCore.NewBlockArgJSON];
    };
  }
}
