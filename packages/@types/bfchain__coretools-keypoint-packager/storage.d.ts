import { FileHelper } from "./fileHelper";
export declare class MemoryStorage<T extends object> {
    private __fileHelper;
    constructor(__fileHelper: FileHelper);
    private __store;
    private __inactiveStore;
    initMemory<K extends keyof T>(key: K, value: T[K]): T[K];
    initInactiveMemory<K extends keyof T>(key: K, value: T[K]): void;
    getMemory<K extends keyof T>(key: K): T[K];
    getInactiveMemory<K extends keyof T>(key: K): T[K];
    setMemory<K extends keyof T>(key: K, value: T[K]): T[K];
    setInactiveMemory<K extends keyof T>(key: K, value: T[K]): T[K];
    backup(path: string): void;
    backupInactiveMemory(path: string): void;
    restore(store: T): void;
    console(): void;
}
