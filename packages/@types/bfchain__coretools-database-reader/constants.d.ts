export declare const enum TRANSACTIONKEYS {
    version = "v",
    type = "t",
    timestamp = "ts",
    senderId = "s",
    senderPublicKey = "s_p",
    senderSecondPublicKey = "s_s_p",
    recipientId = "r",
    rangeType = "rgT",
    range = "rg",
    fee = "f",
    signature = "sign",
    signSignature = "ssign",
    fromMagic = "f_m",
    toMagic = "t_m",
    applyBlockHeight = "aph",
    effectiveBlockHeight = "ebh",
    dappid = "dapp",
    lns = "lns",
    sourceIP = "sip",
    remark = "rmk",
    asset = "a",
    storageKey = "s_k",
    storageValue = "s_v",
    nonce = "n"
}
export declare const enum TRANSACTIONQUERYKEY {
    "transaction.version" = "tr.v",
    "transaction.type" = "tr.t",
    "transaction.timestamp" = "tr.ts",
    "transaction.senderId" = "tr.s",
    "transaction.senderPublicKey" = "tr.s_p",
    "transaction.senderSecondPublicKey" = "tr.s_s_p",
    "transaction.recipientId" = "tr.r",
    "transaction.rangeType" = "tr.rgT",
    "transaction.range" = "tr.rg",
    "transaction.fee" = "tr.f",
    "transaction.signature" = "tr.sign",
    "transaction.signSignature" = "tr.ssign",
    "transaction.fromMagic" = "tr.f_m",
    "transaction.toMagic" = "tr.t_m",
    "transaction.applyBlockHeight" = "tr.aph",
    "transaction.effectiveBlockHeight" = "tr.ebh",
    "transaction.dappid" = "tr.dapp",
    "transaction.lns" = "tr.lns",
    "transaction.sourceIP" = "tr.sip",
    "transaction.remark" = "tr.rmk",
    "transaction.asset" = "tr.a",
    "transaction.storageKey" = "tr.s_k",
    "transaction.storageValue" = "tr.s_v",
    "transaction.nonce" = "tr.n"
}
export declare const enum TRANSACTIONINBLOCKKEYS {
    height = "h",
    tIndex = "tI",
    transactionAssetChanges = "t_a_c",
    assetRestNum = "a_r_n",
    signature = "sign",
    transaction = "tr",
    signSignature = "ssign",
    addresses = "add"
}
export declare const enum TRANSACTIONASSETCHANGEKEY {
    accountType = "act",
    sourceChainMagic = "scm",
    assetType = "at",
    assetPrealnum = "apn"
}
export declare const enum TRANSACTIONASSETRESTNUMKEY {
    remainAssetNum = "ran",
    frozenMainAssetNum = "fman"
}
export interface CompressedTransaction {
    [TRANSACTIONKEYS.version]: number;
    [TRANSACTIONKEYS.type]: string;
    [TRANSACTIONKEYS.timestamp]: number;
    [TRANSACTIONKEYS.senderId]: string;
    [TRANSACTIONKEYS.senderPublicKey]: string;
    [TRANSACTIONKEYS.senderSecondPublicKey]?: string;
    [TRANSACTIONKEYS.recipientId]?: string;
    [TRANSACTIONKEYS.rangeType]?: number;
    [TRANSACTIONKEYS.range]?: string[];
    [TRANSACTIONKEYS.fee]: string;
    [TRANSACTIONKEYS.signature]: string;
    [TRANSACTIONKEYS.signSignature]?: string;
    [TRANSACTIONKEYS.fromMagic]?: string;
    [TRANSACTIONKEYS.toMagic]?: string;
    [TRANSACTIONKEYS.applyBlockHeight]: number;
    [TRANSACTIONKEYS.effectiveBlockHeight]: number;
    [TRANSACTIONKEYS.dappid]?: string;
    [TRANSACTIONKEYS.lns]?: string;
    [TRANSACTIONKEYS.sourceIP]?: string;
    [TRANSACTIONKEYS.remark]?: {
        [key: string]: string;
    };
    [TRANSACTIONKEYS.asset]: object;
    [TRANSACTIONKEYS.storageKey]?: string;
    [TRANSACTIONKEYS.storageValue]?: string;
    [TRANSACTIONKEYS.nonce]: number;
}
export interface CompressedTransactionAssetChange {
    [TRANSACTIONASSETCHANGEKEY.accountType]: number;
    [TRANSACTIONASSETCHANGEKEY.sourceChainMagic]: string;
    [TRANSACTIONASSETCHANGEKEY.assetType]: string;
    [TRANSACTIONASSETCHANGEKEY.assetPrealnum]: string;
}
export interface CompressedAssetPrealnum {
    [TRANSACTIONASSETRESTNUMKEY.remainAssetNum]: string;
    [TRANSACTIONASSETRESTNUMKEY.frozenMainAssetNum]: string;
}
export interface CompressedTransactionInBlock {
    [TRANSACTIONINBLOCKKEYS.height]: number;
    [TRANSACTIONINBLOCKKEYS.tIndex]: number;
    [TRANSACTIONINBLOCKKEYS.transactionAssetChanges]: CompressedTransactionAssetChange[];
    [TRANSACTIONINBLOCKKEYS.assetRestNum]?: CompressedAssetPrealnum;
    [TRANSACTIONINBLOCKKEYS.signature]: string;
    [TRANSACTIONINBLOCKKEYS.transaction]: CompressedTransaction;
    [TRANSACTIONINBLOCKKEYS.signSignature]?: string;
    [TRANSACTIONINBLOCKKEYS.addresses]: string[];
}
export interface CompressedTransactionInBlockWithoutTindex {
    [TRANSACTIONINBLOCKKEYS.height]: number;
    [TRANSACTIONINBLOCKKEYS.tIndex]: number;
    [TRANSACTIONINBLOCKKEYS.transactionAssetChanges]: CompressedTransactionAssetChange[];
    [TRANSACTIONINBLOCKKEYS.assetRestNum]?: CompressedAssetPrealnum;
    [TRANSACTIONINBLOCKKEYS.signature]: string;
    [TRANSACTIONINBLOCKKEYS.transaction]: CompressedTransaction;
    [TRANSACTIONINBLOCKKEYS.signSignature]?: string;
    [TRANSACTIONINBLOCKKEYS.addresses]: string[];
}
export declare const BFCHAIN_PC_DATABASE_READER_ARGS: {
    magic: symbol;
    transactionHelper: symbol;
};
