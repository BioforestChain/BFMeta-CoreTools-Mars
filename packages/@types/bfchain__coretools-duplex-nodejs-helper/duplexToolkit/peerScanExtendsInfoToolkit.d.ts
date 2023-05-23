import { ModuleStroge } from "@bfchain/util";
import { BFChainCore } from "@bfchain/core";
export declare const CHAIN_CHANNEL_INFO_SYMBOL: {
    HEIGHT: symbol;
    ON_NEW_TRANSACTION: symbol;
    ON_NEW_BLOCK: symbol;
    ON_QUERY_TRANSACTION: symbol;
    ON_QUERY_BLOCK: symbol;
    ON_INDEX_TRANSACTION: symbol;
    ON_DOWNLOAD_TRANSACTION: symbol;
    BLOB_SUPPORT_ALGORITHMS: symbol;
};
export declare class PeerScanExtendsInfoToolkit implements BFChainDuplex.Toolkit.PeerScanExtendsInfoToolkit {
    private _moduleMap;
    private bfchainCore;
    private __config;
    constructor(_moduleMap: ModuleStroge, bfchainCore: BFChainCore);
    private __initConfig;
    setConfig(configOptions: BFChainDuplex.Model.INTERFACESTATUSJSON): void;
    get config(): Partial<BFChainDuplex.Model.INTERFACESTATUSJSON>;
    getChainChannelInfo(pool: BFChainDuplex.Pool, asker?: BFChainDuplex.Toolkit.PeerScanAsker | undefined): BFChainUtil.PromiseMaybe<BFChainDuplex.Model.PeerChainHeightInfoJSON | undefined>;
    private _rtcStunServer?;
    getSTUNServiceInfoList(pool: BFChainDuplex.Pool, asker?: BFChainDuplex.Toolkit.PeerScanAsker | undefined): BFChainUtil.PromiseMaybe<BFChainDuplex.Model.PeerSTUNServiceInfoJSON[]>;
    getDAppServiceInfoList(pool: BFChainDuplex.Pool, asker?: BFChainDuplex.Toolkit.PeerScanAsker | undefined): BFChainUtil.PromiseMaybe<BFChainDuplex.Model.PeerDAppServiceInfoJSON[]>;
    getLNSServiceInfoList(pool: BFChainDuplex.Pool, asker?: BFChainDuplex.Toolkit.PeerScanAsker | undefined): BFChainUtil.PromiseMaybe<BFChainDuplex.Model.PeerLNSServiceInfoJSON[]>;
    getCustomInfoList(pool: BFChainDuplex.Pool, asker?: BFChainDuplex.Toolkit.PeerScanAsker | undefined): BFChainUtil.PromiseMaybe<BFChainDuplex.Model.PeerCustomInfoJSON[]>;
}
