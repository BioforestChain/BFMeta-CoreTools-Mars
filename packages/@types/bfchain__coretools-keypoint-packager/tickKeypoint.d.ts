import { ModuleStroge } from "@bfchain/util";
import { TICK_MEMORY_STORAGE_KEYS } from "./constants";
export declare class TickKeypoint {
    private __logger;
    private __checkpointRootPath;
    private __fileHelper;
    constructor(__logger: {
        debug: (message: any, data?: any) => void;
    }, __checkpointRootPath: string);
    static from(args: {
        logger: BFChainCoreTools.KeypointPackager.Logger;
        checkpointRootPath: string;
    }, moduleMap?: ModuleStroge): TickKeypoint;
    private __memoryStorage;
    initMemoryStorage(): void;
    resetMemory(): void;
    setBalanceAndTxRate(value: {
        [key: number]: bigint;
    }): void;
    setMaxBeginBalance(value: bigint): void;
    setMaxTxCount(value: number): void;
    get getMemory(): <K extends TICK_MEMORY_STORAGE_KEYS>(key: K) => {
        round_roundDelegates: BFChainCoreTools.KeypointPackager.Ticks.RoundDelegatesModel;
        round_balanceAndTxRate: BFChainCoreTools.KeypointPackager.Ticks.BalanceAndTxRateModel;
        round_voteRecords: BFChainCoreTools.KeypointPackager.Ticks.VoteRecordsModel;
        round_delegatesVoters: BFChainCoreTools.KeypointPackager.Ticks.DelegatesVotersModel;
        round_voteAccounts: BFChainCoreTools.KeypointPackager.Ticks.VoteAccountsModel;
        round_maxTxCount: number;
        round_maxBeginBalance: bigint;
    }[K];
    get backup(): (path: string) => void;
    private __getCheckpointPath;
    private __getCheckpointPaths;
    restoreCheckPoint(options: BFChainCoreTools.KeypointPackager.RestoreCheckPointOptions): void;
}
