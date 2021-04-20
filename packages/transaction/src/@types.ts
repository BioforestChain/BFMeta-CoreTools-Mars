declare namespace BFChainCoreTools {
  type RANGE_TYPE = import("@bfchain/core").RANGE_TYPE;

  type AccountPowInfoModel = {
    round: number;
    equity: string;
    txCount: number;
  };

  type MyTransactionArgv = {
    version?: number;
    secret: string;
    secondSecret?: string;
    recipientId?: string;
    rangeType?: RANGE_TYPE;
    range?: string[];
    timestamp: number;
    fee: string;
    applyBlockHeight: number;
    remark?: string;
    dappid?: string;
    lns?: string;
    sourceIP?: string;
    fromMagic?: string;
    toMagic?: string;
    effectiveBlockHeight?: number;
    storage?: {
      key: string;
      value: string;
    };
  };

  type MyTransactionOptions = Omit<MyTransactionArgv, "secret" | "secondSecret"> & {
    publicKey: string;
    secondPublicKey?: string;
  };

  type MyTransactionOtherOptions = {
    ciphertext?: string;
    ciphertexts?: string[];
  };
}
