import { EventEmitter, TimeHelper } from "@bfchain/util";
import { BFChainCore } from "@bfchain/core";
import { WebSocketFiber, PeerScanExtendsInfoToolkit } from "./duplexToolkit";
export declare class DuplexToolkitHelper implements BFChainDuplex.Toolkit {
    private timeHelper;
    private bfchainCore;
    readonly peerScanExtendsInfoGetter: PeerScanExtendsInfoToolkit;
    private __blockGetterHelper;
    private _autoConnectJob;
    constructor(timeHelper: TimeHelper, bfchainCore: BFChainCore, peerScanExtendsInfoGetter: PeerScanExtendsInfoToolkit);
    now(): number;
    events: EventEmitter<BFChainDuplex.Toolkit.EventMap, never, BFChainDuplex.Toolkit.EventMap>;
    getWebsocketFiber(pool: BFChainDuplex.Pool, webSocketEnterPoint: BFChainDuplex.Model.EnterPointSchemeJSON): WebSocketFiber | undefined;
    lnsQuery(lns: string): BFChainUtil.PromiseMaybe<string | import("@bfchain/duplex").DPLModel>;
    lnsQueryList(lns: string): BFChainUtil.PromiseMaybe<import("@bfchain/core-model").SetLnsRecordValueTransaction[]>;
    addLnsTransaction(tr: BFChainCore.Transaction<BFChainCore.SetLnsRecordValueAssetJSON>): BFChainUtil.PromiseMaybe<boolean>;
    deleteLnsTransaction(tr: BFChainCore.Transaction<BFChainCore.SetLnsRecordValueAssetJSON>): BFChainUtil.PromiseMaybe<boolean>;
    createLnsTransaction(mac: Uint8Array, ip: string, lnsName?: string): Promise<import("@bfchain/core").Transaction<BFChainCore.SetLnsRecordValueAssetJSON>>;
    getWebRTCOfferFiber(liber: BFChainDuplex.Liber, webrtcEnterPoint: BFChainDuplex.Model.EnterPointSchemeJSON): Promise<{
        fiber: BFChainDuplex.Fiber;
        answerSDP: string;
    } | undefined>;
    getWebRTCAnswerFiber(liber: BFChainDuplex.Liber): Promise<BFChainDuplex.Fiber | undefined>;
    getNeedToBreakConnect(connects: BFChainDuplex.PoolJob.LiberScore[]): Promise<BFChainDuplex.PoolJob.LiberScore[]>;
    isConnectNewNode(): Promise<boolean>;
    savePeerScanPersistList(persistList: BFChainCore.Transaction<BFChainCore.SetLnsRecordValueAssetJSON>[]): Promise<boolean>;
    getPeerScanPersistList(): Promise<BFChainCore.Transaction<BFChainCore.SetLnsRecordValueAssetJSON>[] | undefined>;
    deletePeerScanPersist(ip: string): Promise<boolean>;
    savePeerWeightList(peerWeights: BFChainDuplex.Toolkit.PeerWeight[]): Promise<boolean>;
    getPeerWeight(ip: string): Promise<BFChainDuplex.Toolkit.PeerWeight | undefined>;
    getPeerWeightList(): Promise<Map<string, BFChainDuplex.Toolkit.PeerWeight>>;
    deletePeerWeightList(peerWeights: BFChainDuplex.Toolkit.PeerWeight[]): Promise<boolean>;
}
