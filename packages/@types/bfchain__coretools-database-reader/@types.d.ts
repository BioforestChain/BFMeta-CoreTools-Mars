declare namespace BFChainCoreTools {
    namespace DatabaseReader {
        type MongooseDocument = import("mongoose").Document;
        type DocumentDefinition<T> = Omit<T, Exclude<keyof MongooseDocument, "_id">>;
        type CompressedTransactionInsertModel = import("./constants").CompressedTransaction;
        type CompressedTransactionAssetChangeInsertModel = import("./constants").CompressedTransactionAssetChange;
        type CompressedAssetPrealnumInsertModel = import("./constants").CompressedAssetPrealnum;
        type CompressedTransactionInBlockInsertModel = import("./constants").CompressedTransactionInBlock;
        type CompressedTransactionInBlockMongoModel = CompressedTransactionInBlockInsertModel & MongooseDocument;
        type CompressedTransactionInBlockWithoutTindexInsertModel = import("./constants").CompressedTransactionInBlockWithoutTindex;
    }
}
