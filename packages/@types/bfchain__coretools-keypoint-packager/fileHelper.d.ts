/// <reference types="node" />
import * as fs from "node:fs";
export declare class FileHelper {
    private __splitChar;
    rewriteFileIfExist(savePath: string, data: Buffer): void;
    readFileFromPath(tagetPath: string): Buffer;
    delDir(path: string): void;
    mkdirSync(dir: string): Promise<void>;
    deleteFolder(targetPath: string): void;
    forceInitPath(path: string): void;
    initPath(path: string): void;
    forceReadPathFiles(path: string): string[];
    checkExistsSync(path: string): boolean;
    readStat(path: string): fs.Stats;
}
