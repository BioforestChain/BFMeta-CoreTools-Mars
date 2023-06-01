import { ModuleStroge } from "@bfchain/util";
import { TransactionHelper } from "@bfchain/core";
export declare class DatabaseReader {
    private __magic;
    private __transactionHelper;
    constructor(__magic: string, __transactionHelper: TransactionHelper);
    getAddresses(transaction: BFChainCore.Transaction | BFChainCore.TransactionJSON, addressSet: Set<string>): void;
    compressionTransaction(transaction: BFChainCore.Transaction): import("./constants").CompressedTransaction;
    compressionTransactionInBlock(trsInBlock: BFChainCore.TransactionInBlock): import("./constants").CompressedTransactionInBlock;
    decompressionTransaction<T extends BFChainCore.TransactionJSON>(compressedTr: BFChainCoreTools.DatabaseReader.CompressedTransactionInsertModel): T;
    decompressionTransactionInBlock<T extends BFChainCore.TransactionJSON>(ctrsInBlock: BFChainCoreTools.DatabaseReader.DocumentDefinition<BFChainCoreTools.DatabaseReader.CompressedTransactionInBlockMongoModel>): {
        tib: BFChainCore.TransactionInBlockJSON<T>;
        parentId: string;
        children: BFChainCoreTools.DatabaseReader.ChildInfo[];
    };
    compressionTransactionJson(transaction: BFChainCore.TransactionJSON): import("./constants").CompressedTransaction;
    compressionTransactionInBlockJson(trsInBlock: BFChainCore.TransactionInBlockJSON): import("./constants").CompressedTransactionInBlockWithoutTindex;
    static from(args: {
        magic: string;
        transactionHelper: TransactionHelper;
    }, moduleMap?: ModuleStroge): DatabaseReader;
}
