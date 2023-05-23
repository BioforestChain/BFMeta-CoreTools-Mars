import * as crypto from "crypto";
import { BFChainPeer, PeerFilter, BFChainPeerFactory } from "./peerFilterHelper";
import { ChannelClient, ChannelServer } from "./channelHelper";
import { ChannelCore, BFChainCore } from "@bfchain/core";
import {
    BFChainDuplex,
    MacHelper,
    PeerExtendsInfoPackageModel,
    DihtRow,
    POOL_INJECT_TOKEN,
    DIHT_ROW_SYMBOL,
    LNSChannelBrowser,
    DUPLEX_LNS_CHANNEL_ARGS,
    SCHEME_ENTER_POINT_TYPE,
} from "@bfchain/duplex";
import { Injectable, Inject, ModuleStroge, Resolve } from "@bfchain/util";
import { NetworkInterfaceHelper } from "./networkInterfaceHelper";
import { DuplexToolkitHelper } from "./duplexToolkitHelper";
import { DuplexInstallEvents } from "./duplexInstallEvents";

export const PEER_DUPLEX_HANDLER_ARGS = {
    MID: Symbol("peerMid"),
    NET_INTERFACE_ID_SYMBOL: Symbol("peerNetInterfaceId"),
};

export const PEER_SEARCHER_ARGS = {
    ADDRESS: Symbol("address"),
    PEERFILTER_OPTS: Symbol("PeerFilter-Options"),
    SERVER_PORT: Symbol("serverPort"),
};

enum CHANNELBROADCASTRETURNSTATUS {
    SUCCESS,
    TIMEOUT,
}
type ChannelBroadcastReturnModel = {
    successCount: number;
    errorCount: number;
    status: CHANNELBROADCASTRETURNSTATUS;
    total: number;
    costTime?: number;
};

@Injectable()
export class PeerSearcher {
    private _dpcPool?: BFChainDuplex.Pool;
    public peerFilter!: PeerFilter;
    @Inject(MacHelper) private _macHelper!: MacHelper;

    public getIdentifyHash(address: string, hashLen = 10) {
        /**
         * 地址对应的完整160位长度
         */
        const fullIdentifyHash = (() => {
            try {
                if (address) {
                    return this.bfchainCore.base58Helper.decode(address.substr(this.bfchainCore.config.initials.length));
                }
            } catch (err) {}
            return crypto.randomBytes(20);
        })();
        return fullIdentifyHash;
    }
    getDPCPool() {
        if (!this._dpcPool) {
            const mac = crypto.randomBytes(20);
            this.bfchainCore.base58Helper.encode(mac).then((add) => {
                console.debug(`random address : ${add}`);
            });
            this._dpcPool = this.__bfchainDuplex.createDynamicPeerConnectionPool(
                {
                    mac,
                    maxChannelNumber: 3,
                    port: this.bfchainCore.config.ports.port,
                },
                this.bfchainCore.moduleMap
            );
        }
        return this._dpcPool;
    }

    @Inject(BFChainPeer, { optional: true, autoResolve: false }) private _bfchainPeer?: BFChainPeer;
    public getBFChainPeer() {
        if (!this._bfchainPeer) {
            this._bfchainPeer = BFChainPeerFactory(this.bfchainCore.moduleMap);
        }
        return this._bfchainPeer;
    }

    constructor(
        @Inject(PEER_SEARCHER_ARGS.ADDRESS) public readonly address: string,
        @Inject(PEER_SEARCHER_ARGS.SERVER_PORT) public readonly serverPort: number,
        private __duplexToolkitHelper: DuplexToolkitHelper,
        private __bfchainDuplex: BFChainDuplex,
        private __duplexCore: ChannelCore,
        private __channelServer: ChannelServer,
        private _networkInterfaceHelper: NetworkInterfaceHelper,
        private duplexInstallEvents: DuplexInstallEvents,
        public bfchainCore: BFChainCore
    ) {}

    private _ENDPOINT_PEERDUPLEXHANLDER_WM = new WeakMap<BFChainCore.ChannelEndpointInterface, ChannelClient>();

    /**由双向通讯实例创建节点双工通讯实例 */
    createChainChannelFromDuplexEndpoint(duplexEndpoint: BFChainCore.ChannelEndpointInterface, netInterfaceId: string, timeout = 30000) {
        let peerDuplexHanlder = this._ENDPOINT_PEERDUPLEXHANLDER_WM.get(duplexEndpoint);
        if (!peerDuplexHanlder) {
            peerDuplexHanlder = this.__duplexCore.registryChannel(
                duplexEndpoint,
                ChannelClient,
                new ModuleStroge([[PEER_DUPLEX_HANDLER_ARGS.NET_INTERFACE_ID_SYMBOL, netInterfaceId]], this.bfchainCore.moduleMap),
                timeout
            );
            this.duplexInstallEvents.install(peerDuplexHanlder, netInterfaceId);
            console.debug(`createChainChannelFromDuplexEndpoint : ${netInterfaceId} id: ${peerDuplexHanlder.channelClientId}`);
            this._ENDPOINT_PEERDUPLEXHANLDER_WM.set(duplexEndpoint, peerDuplexHanlder);
            /**
             * 打印错误日志
             * @TODO 按需拉黑作恶节点
             */
            peerDuplexHanlder.on("handleMessageError", (err, next) => {
                console.error(err);
                return next();
            });
        }
        return peerDuplexHanlder;
    }

    private _EP_LNSCB_WM = new WeakMap<BFChainCore.ChannelEndpointInterface, LNSChannelBrowser>();
    /**由双向通讯实例创建LNS通讯实例 */
    createLNSChannelFromDuplexEndpoint(duplexEndpoint: BFChainCore.ChannelEndpointInterface) {
        let distrustLNSChannel = this._EP_LNSCB_WM.get(duplexEndpoint);
        if (!distrustLNSChannel) {
            distrustLNSChannel = Resolve(
                LNSChannelBrowser,
                new ModuleStroge(
                    [
                        [DUPLEX_LNS_CHANNEL_ARGS.ENDPOINT, duplexEndpoint],
                        [DUPLEX_LNS_CHANNEL_ARGS.TOOLKIT, this.__duplexToolkitHelper],
                    ],
                    this.bfchainCore.moduleMap
                )
            );
            this._EP_LNSCB_WM.set(duplexEndpoint, distrustLNSChannel);
        }
        return distrustLNSChannel;
    }

    /**将url转为节点 */
    private async __makeUrlToRow(url: string) {
        const idx = url.lastIndexOf(":");
        let ip;
        if (idx !== -1) {
            ip = url.substring(0, idx);
        } else {
            ip = url;
        }
        const mac = new Uint8Array();
        const lnsTrs = await this.__duplexToolkitHelper.createLnsTransaction(mac, ip);
        const dihtRow: BFChainDuplex.DIHT.Row = Resolve(
            DihtRow,
            new ModuleStroge([
                [POOL_INJECT_TOKEN, await this.getDPCPool()],
                [DIHT_ROW_SYMBOL.MAC, mac],
                [DIHT_ROW_SYMBOL.LNS_TRS, lnsTrs],
                [DIHT_ROW_SYMBOL.EXTENDS_INFO, PeerExtendsInfoPackageModel.fromObject({})],
            ])
        );
        return dihtRow;
    }

    /**加入到节点表中 */
    private async __addToPeerTableByRow(item: BFChainDuplex.DIHT.Row) {
        return this.getDPCPool().diht.upsert(item);
    }

    public activeConn: string[] = [];
    private async __initPeerScan(serverPort = 8888) {
        const networkInterfaceList: BFChainDuplex.DIHT.Row[] = [];
        //#endregion 配置文件节点
        //#region 环境变量节点
        if (process.env.peerHost && process.env.peerPort) {
            const port = process.env.peerPort;
            const hostname = process.env.peerHost || this._networkInterfaceHelper.address;
            const url = `${hostname}:${port}`;
            const item = await this.__makeUrlToRow(url);
            networkInterfaceList.push(item);
        }
        //#endregion 环境变量节点

        const urls = networkInterfaceList.map((v) => v.networkInterface.enterPoint.detail);
        console.debug(`will connect... `, urls);
        this.activeConn = urls;
        /**
         * 创建连接池
         */
        const dpcPool = this.getDPCPool();
        dpcPool.on("liberAvailable", (ev) => {
            if (ev.sourceFiber.enterPoint.type === SCHEME_ENTER_POINT_TYPE.LOCAL) {
                /// 排除本地节点
                return;
            }
            const dpc = ev.sourceFiber.toDuplexca(ev.connectionId);
            // logger.debug(`on liberAvailable .... filter:${ev.sourceFiber.toString(true)}; cid:${ev.connectionId}`);
            /// 为可用节点提供区块链数据服务
            this.createChainChannelFromDuplexEndpoint(dpc.toChainChannelEndpoint(), dpc.displayName);
            /// 为可用节点提供lns域名服务
            this.createLNSChannelFromDuplexEndpoint(dpc.toLNSChannelEndpoint());
        });
        /**
         * 创建过滤器
         */
        this.peerFilter = this.getBFChainPeer().createPeerFilter(dpcPool, (endpoint) => {
            const channelClient = this.createChainChannelFromDuplexEndpoint(endpoint, "?");
            return channelClient;
        });
        this.peerFilter.on("startScan", () => {
            this.__channelServer.startServer(dpcPool, serverPort);
            console.info("Begin to scan peers");
        });
        if (networkInterfaceList.length) {
            for (const item of networkInterfaceList) {
                await this.__addToPeerTableByRow(item);
            }
        }
    }
    private __isSearching = false;

    async searchPeers(serverPort?: number) {
        if (this.__isSearching) {
            return;
        } else {
            this.__isSearching = true;
            return new Promise<void>(async (resolve, reject) => {
                try {
                    await this.__initPeerScan(serverPort);
                    this.peerFilter.searchPeers();
                    this.peerFilter.on("bootstrapPeerFilter", () => {
                        resolve();
                    });
                } catch (err) {
                    console.error(err);
                    reject(err);
                }
            });
        }
    }

    async outbing(uri: string, timeout?: number) {
        const dpcPool = this.getDPCPool();
        const liber = await dpcPool.createLiber(uri);
        if (liber) {
            const dpc = await liber.fiber.waitDuplexca(liber.connectionId);
            if (!dpc) {
                throw new Error(`Failed to connect ${uri}`);
            }
            const endpoint = dpc.toChainChannelEndpoint();
            const peerChannel = this.createChainChannelFromDuplexEndpoint(endpoint, uri, timeout);
            peerChannel.onClose((err) => {
                console.log(`${uri} disconnect`);
            });
            return peerChannel;
        } else {
            throw new Error(`Failed to create liber ${uri}`);
        }
    }
}
