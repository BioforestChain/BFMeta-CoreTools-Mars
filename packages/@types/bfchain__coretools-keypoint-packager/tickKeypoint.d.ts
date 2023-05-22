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
        logger: BFChainCoreTools.Logger;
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
        round_roundDelegates: BFChainCoreTools.Ticks.RoundDelegatesModel;
        round_balanceAndTxRate: BFChainCoreTools.Ticks.BalanceAndTxRateModel;
        round_voteRecords: BFChainCoreTools.Ticks.VoteRecordsModel;
        round_delegatesVoters: BFChainCoreTools.Ticks.DelegatesVotersModel;
        round_voteAccounts: BFChainCoreTools.Ticks.VoteAccountsModel;
        round_maxTxCount: number;
        round_maxBeginBalance: bigint;
    }[K];
    get backup(): (path: string) => void;
    private __getCheckpointPath;
    private __getCheckpointPaths;
    restoreCheckPoint(options: BFChainCoreTools.RestoreCheckPointOptions): void;
}
