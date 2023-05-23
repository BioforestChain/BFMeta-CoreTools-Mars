declare namespace BFChainCoreTools {
    namespace AddressLns {
        interface MarkTransactionArgv {
            secret: string;
            secondSecret?: string;
            recipientId: string;
            rangeType?: import("@bfchain/core-model").RANGE_TYPE;
            range?: string[];
            timestamp?: number;
            fee: string;
            applyBlockHeight: number;
            remark?: {
                [key: string]: string;
            };
            dappid: string;
            lns?: string;
            sourceIP?: string;
            fromMagic?: string;
            toMagic?: string;
            effectiveBlockHeight?: number;
        }
    }
}
