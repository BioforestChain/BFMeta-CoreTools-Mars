declare namespace BFChainCoreTools {
    type BNID_TYPE = import("@bfchain/core").BNID_TYPE;
    type AccountPowInfoModel = {
        round: number;
        equity: string;
        txCount: number;
    };
}
