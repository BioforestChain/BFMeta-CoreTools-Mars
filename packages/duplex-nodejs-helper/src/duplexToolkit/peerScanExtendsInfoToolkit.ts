import * as fs from "fs";
import { Injectable, ModuleStroge, Inject } from "@bfchain/util";
import { BFChainCore } from "@bfchain/core";
import { DUPLEX_PEERSCAN_TOOLKIT_SYMBOL } from "@bfchain/duplex-helper";
const configPath = `${process.cwd()}/assets/peerScan.json`;

export const CHAIN_CHANNEL_INFO_SYMBOL = {
    HEIGHT: Symbol.for("height"),
    ON_NEW_TRANSACTION: Symbol.for("onNewTransaction"),
    ON_NEW_BLOCK: Symbol.for("onNewBlock"),
    ON_QUERY_TRANSACTION: Symbol.for("onQueryTransaction"),
    ON_QUERY_BLOCK: Symbol.for("onQueryBlock"),
    ON_INDEX_TRANSACTION: Symbol.for("onIndexTransaction"),
    ON_DOWNLOAD_TRANSACTION: Symbol.for("onDownloadTransaction"),
    BLOB_SUPPORT_ALGORITHMS: Symbol.for("blobSupportAlgorithms"),
};

@Injectable(DUPLEX_PEERSCAN_TOOLKIT_SYMBOL)
export class PeerScanExtendsInfoToolkit implements BFChainDuplex.Toolkit.PeerScanExtendsInfoToolkit {
    private __config!: BFChainCoreTools.DuplexNodeJsHelper.PeerScanInterfaceStatus;

    constructor(private _moduleMap: ModuleStroge, private bfchainCore: BFChainCore) {
        this.__initConfig();
    }

    private __initConfig() {
        this.__config = {
            onNewTransaction: false,
            onNewBlock: false,
            onQueryTransaction: true,
            onQueryBlock: true,
            onIndexTransaction: true,
            onDownloadTransaction: true,
            blobSupportAlgorithms: [],
        };
        if (fs.existsSync(configPath)) {
            const configOptions: BFChainDuplex.Model.INTERFACESTATUSJSON = JSON.parse(fs.readFileSync(configPath).toString());
            this.setConfig(configOptions);
        }
    }

    setConfig(configOptions: BFChainDuplex.Model.INTERFACESTATUSJSON) {
        if (!this.__config) {
            this.__initConfig();
        }
        const { onNewTransaction, onNewBlock, onQueryTransaction, onQueryBlock, onIndexTransaction, onDownloadTransaction } = configOptions;
        onNewTransaction !== undefined && (this.__config.onNewTransaction = onNewTransaction);
        onNewBlock !== undefined && (this.__config.onNewBlock = onNewBlock);
        onQueryTransaction !== undefined && (this.__config.onQueryTransaction = onQueryTransaction);
        onQueryBlock !== undefined && (this.__config.onQueryBlock = onQueryBlock);
        onIndexTransaction !== undefined && (this.__config.onIndexTransaction = onIndexTransaction);
        onDownloadTransaction !== undefined && (this.__config.onDownloadTransaction = onDownloadTransaction);
    }

    get config() {
        if (!this.__config) {
            this.__initConfig();
        }
        return this.__config;
    }

    getChainChannelInfo(
        pool: BFChainDuplex.Pool,
        asker?: BFChainDuplex.Toolkit.PeerScanAsker | undefined
    ): BFChainUtil.PromiseMaybe<BFChainDuplex.Model.PeerChainHeightInfoJSON | undefined> {
        const config = this.config;
        const moduleMap = this._moduleMap;
        const onNewTransaction = moduleMap.get<BFChainCoreTools.DuplexNodeJsHelper.PeerScanInterfaceStatus["onNewTransaction"]>(CHAIN_CHANNEL_INFO_SYMBOL.ON_NEW_TRANSACTION);
        const onNewBlock = moduleMap.get<BFChainCoreTools.DuplexNodeJsHelper.PeerScanInterfaceStatus["onNewBlock"]>(CHAIN_CHANNEL_INFO_SYMBOL.ON_NEW_BLOCK);
        const onQueryTransaction = moduleMap.get<BFChainCoreTools.DuplexNodeJsHelper.PeerScanInterfaceStatus["onQueryTransaction"]>(
            CHAIN_CHANNEL_INFO_SYMBOL.ON_QUERY_TRANSACTION
        );
        const onQueryBlock = moduleMap.get<BFChainCoreTools.DuplexNodeJsHelper.PeerScanInterfaceStatus["onQueryBlock"]>(CHAIN_CHANNEL_INFO_SYMBOL.ON_QUERY_BLOCK);
        const onIndexTransaction = moduleMap.get<BFChainCoreTools.DuplexNodeJsHelper.PeerScanInterfaceStatus["onIndexTransaction"]>(
            CHAIN_CHANNEL_INFO_SYMBOL.ON_INDEX_TRANSACTION
        );
        const onDownloadTransaction = moduleMap.get<BFChainCoreTools.DuplexNodeJsHelper.PeerScanInterfaceStatus["onDownloadTransaction"]>(
            CHAIN_CHANNEL_INFO_SYMBOL.ON_DOWNLOAD_TRANSACTION
        );
        const blobSupportAlgorithms = moduleMap.get<BFChainCoreTools.DuplexNodeJsHelper.PeerScanInterfaceStatus["blobSupportAlgorithms"]>(
            CHAIN_CHANNEL_INFO_SYMBOL.BLOB_SUPPORT_ALGORITHMS
        );

        return {
            height: moduleMap.get(CHAIN_CHANNEL_INFO_SYMBOL.HEIGHT) || 1,
            lastConsensusVersion: 1,
            timestamp: this.bfchainCore.time.getTimestamp(),
            magic: this.bfchainCore.config.magic,
            networkLoad: {
                maxLoad: 1,
                loaded: 1,
            },
            status: 1,
            interfaceStatus: {
                onNewTransaction: onNewTransaction ?? config.onNewTransaction,
                onNewBlock: onNewBlock ?? config.onNewBlock,
                onQueryTransaction: onQueryTransaction ?? config.onQueryTransaction,
                onQueryBlock: onQueryBlock ?? config.onQueryBlock,
                onIndexTransaction: onIndexTransaction ?? config.onIndexTransaction,
                onDownloadTransaction: onDownloadTransaction ?? config.onDownloadTransaction,
                blobSupportAlgorithms: blobSupportAlgorithms ?? config.blobSupportAlgorithms ?? [],
            },
        };
    }

    @Inject("bfchain-pc:duplex-webrtc-server", {
        optional: true,
    })
    private _rtcStunServer?: BFChainCoreTools.DuplexNodeJsHelper.DuplexWebRTCStunServerInterface;
    getSTUNServiceInfoList(
        pool: BFChainDuplex.Pool,
        asker?: BFChainDuplex.Toolkit.PeerScanAsker | undefined
    ): BFChainUtil.PromiseMaybe<BFChainDuplex.Model.PeerSTUNServiceInfoJSON[]> {
        if (this._rtcStunServer) {
            return this._rtcStunServer.startServer();
        }
        return [];
    }
    getDAppServiceInfoList(
        pool: BFChainDuplex.Pool,
        asker?: BFChainDuplex.Toolkit.PeerScanAsker | undefined
    ): BFChainUtil.PromiseMaybe<BFChainDuplex.Model.PeerDAppServiceInfoJSON[]> {
        return [];
    }
    getLNSServiceInfoList(
        pool: BFChainDuplex.Pool,
        asker?: BFChainDuplex.Toolkit.PeerScanAsker | undefined
    ): BFChainUtil.PromiseMaybe<BFChainDuplex.Model.PeerLNSServiceInfoJSON[]> {
        return [];
    }
    getCustomInfoList(
        pool: BFChainDuplex.Pool,
        asker?: BFChainDuplex.Toolkit.PeerScanAsker | undefined
    ): BFChainUtil.PromiseMaybe<BFChainDuplex.Model.PeerCustomInfoJSON[]> {
        return [];
    }
}
