import { ModuleStroge } from "@bfchain/util";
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
    get getMemory(): <K extends never>(key: K) => {}[K];
    get backup(): (path: string) => void;
    private __getCheckpointPath;
    private __getCheckpointPaths;
    restoreCheckPoint(options: BFChainCoreTools.KeypointPackager.RestoreCheckPointOptions): void;
}
