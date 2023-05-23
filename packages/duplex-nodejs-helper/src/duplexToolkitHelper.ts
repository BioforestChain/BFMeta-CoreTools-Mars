import { DUPLEX_TOOLKIT_SYMBOL, AutoConnectJob } from "@bfchain/duplex";
import { Injectable, EventEmitter, TimeHelper, Inject, Resolve } from "@bfchain/util";
import { BFChainCore, RECORD_TYPE, RECORD_OPERATION_TYPE } from "@bfchain/core";
import { mySetLnsRecordValue } from "@bfchain/coretools-transaction";
import { WebSocketFiber, WebRtcOfferFiber, PeerScanExtendsInfoToolkit } from "./duplexToolkit";

@Injectable(DUPLEX_TOOLKIT_SYMBOL)
export class DuplexToolkitHelper implements BFChainDuplex.Toolkit {
  @Inject("blockGetterHelper", { dynamics: true })
  private __blockGetterHelper!: BFChainCore.BlockGetterHelperInterface;
  @Inject(AutoConnectJob)
  private _autoConnectJob!: AutoConnectJob;
  constructor(
    private timeHelper: TimeHelper,
    private bfchainCore: BFChainCore,
    public readonly peerScanExtendsInfoGetter: PeerScanExtendsInfoToolkit,
  ) {}
  now() {
    return this.timeHelper.now();
  }
  events = new EventEmitter<BFChainDuplex.Toolkit.EventMap>();

  getWebsocketFiber(
    pool: BFChainDuplex.Pool,
    webSocketEnterPoint: BFChainDuplex.Model.EnterPointSchemeJSON,
  ) {
    try {
      const fiber = new WebSocketFiber(pool, webSocketEnterPoint);
      return fiber;
    } catch {}
  }
  lnsQuery(lns: string): BFChainUtil.PromiseMaybe<string | import("@bfchain/duplex").DPLModel> {
    throw new Error("Method not implemented.");
  }

  lnsQueryList(
    lns: string,
  ): BFChainUtil.PromiseMaybe<import("@bfchain/core-model").SetLnsRecordValueTransaction[]> {
    throw new Error("Method not implemented.");
  }

  addLnsTransaction(
    tr: BFChainCore.Transaction<BFChainCore.SetLnsRecordValueAssetJSON>,
  ): BFChainUtil.PromiseMaybe<boolean> {
    throw new Error("Method not implemented.");
  }

  deleteLnsTransaction(
    tr: BFChainCore.Transaction<BFChainCore.SetLnsRecordValueAssetJSON>,
  ): BFChainUtil.PromiseMaybe<boolean> {
    throw new Error("Method not implemented.");
  }

  async createLnsTransaction(mac: Uint8Array, ip: string, lnsName?: string) {
    let locationName;
    if (lnsName) {
      locationName = lnsName;
    } else {
      locationName = this.bfchainCore.config.genesisBlock.asset.genesisAsset.genesisLocationName;
    }

    const mainSecret = "wtt";
    const applyBlockHeight = 1; //(await this.__blockGetterHelper.getLastBlock()).height;
    let recordTypeValue = RECORD_TYPE.IPV4;
    if (ip.startsWith("[")) {
      recordTypeValue = RECORD_TYPE.IPV6;
    }
    const lnsRecordValue = {
      name: locationName,
      sourceChainName: this.bfchainCore.config.chainName,
      sourceChainMagic: this.bfchainCore.config.magic,
      operationType: RECORD_OPERATION_TYPE.ADD,
      addRecord: {
        recordType: recordTypeValue,
        recordValue: ip,
      },
    };

    const txbody: BFChainCoreTools.MyTransactionArgv = {
      secret: mainSecret,
      secondSecretInfo: undefined,
      timestamp: this.bfchainCore.time.getSlotNumberByTimestamp(), // 生成交易时间戳
      fee: "120",
      applyBlockHeight,
      dappid: "",
      lns: "",
      sourceIP: "",
      remark: { message: "create setLnsRecordValue" },
    };
    const lnsTrs = await mySetLnsRecordValue.generateSetLnsRecordValue(
      txbody,
      lnsRecordValue,
      {
        round: 1,
        equity: "0",
        txCount: 0,
      },
      this.bfchainCore,
    );
    const t = lnsTrs as BFChainCore.Transaction<BFChainCore.SetLnsRecordValueAssetJSON>;
    return t;
  }

  async getWebRTCOfferFiber(
    liber: BFChainDuplex.Liber,
    webrtcEnterPoint: BFChainDuplex.Model.EnterPointSchemeJSON,
  ): Promise<{ fiber: BFChainDuplex.Fiber; answerSDP: string } | undefined> {
    const pool = liber.fiber.sourcePool;
    const fiber = new WebRtcOfferFiber(pool, webrtcEnterPoint, liber.fiber, liber.connectionId);
    const answer = await fiber.afterInit();
    if (answer) {
      return {
        fiber,
        answerSDP: answer.sdp,
      };
    }
  }
  async getWebRTCAnswerFiber(liber: BFChainDuplex.Liber): Promise<BFChainDuplex.Fiber | undefined> {
    return;
  }

  async getNeedToBreakConnect(
    connects: BFChainDuplex.PoolJob.LiberScore[],
  ): Promise<BFChainDuplex.PoolJob.LiberScore[]> {
    return [];
  }

  async isConnectNewNode() {
    return await this._autoConnectJob.isConnectNewNode();
  }

  async savePeerScanPersistList(
    persistList: BFChainCore.Transaction<BFChainCore.SetLnsRecordValueAssetJSON>[],
  ): Promise<boolean> {
    return true;
  }

  async getPeerScanPersistList(): Promise<
    BFChainCore.Transaction<BFChainCore.SetLnsRecordValueAssetJSON>[] | undefined
  > {
    return;
  }
  async deletePeerScanPersist(ip: string): Promise<boolean> {
    return true;
  }
  async savePeerWeightList(peerWeights: BFChainDuplex.Toolkit.PeerWeight[]): Promise<boolean> {
    return true;
  }
  async getPeerWeight(ip: string): Promise<BFChainDuplex.Toolkit.PeerWeight | undefined> {
    return;
  }
  async getPeerWeightList(): Promise<Map<string, BFChainDuplex.Toolkit.PeerWeight>> {
    return new Map();
  }
  async deletePeerWeightList(peerWeights: BFChainDuplex.Toolkit.PeerWeight[]): Promise<boolean> {
    return true;
  }
}
