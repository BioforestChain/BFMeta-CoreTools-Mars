// #region enum
// 改了这个一定要记得改 TRANSACTIONQUERYKEY
export const enum TRANSACTIONKEYS {
    /**version */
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
    nonce = "n",
}

export const enum TRANSACTIONQUERYKEY {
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
    "transaction.nonce" = "tr.n",
}
export const enum TRANSACTIONINBLOCKKEYS {
    height = "h",
    tIndex = "tI",
    transactionAssetChanges = "t_a_c",
    assetRestNum = "a_r_n",
    signature = "sign",
    transaction = "tr",
    signSignature = "ssign",
    addresses = "add",
}
export const enum TRANSACTIONASSETCHANGEKEY {
    accountType = "act",
    sourceChainMagic = "scm",
    assetType = "at",
    assetPrealnum = "apn",
}
export const enum TRANSACTIONASSETRESTNUMKEY {
    remainAssetNum = "ran",
    frozenMainAssetNum = "fman",
}
// #endregion

// #region type
export interface CompressedTransaction {
    /**version */
    [TRANSACTIONKEYS.version]: number;
    /**type */
    [TRANSACTIONKEYS.type]: string;
    /**timestamp */
    [TRANSACTIONKEYS.timestamp]: number;
    /**senderId */
    [TRANSACTIONKEYS.senderId]: string;
    /**senderPublicKey */
    [TRANSACTIONKEYS.senderPublicKey]: string;
    /**senderSecondPublicKey */
    [TRANSACTIONKEYS.senderSecondPublicKey]?: string;
    /**recipientId */
    [TRANSACTIONKEYS.recipientId]?: string;
    /**rangeType */
    [TRANSACTIONKEYS.rangeType]?: number;
    /**range */
    [TRANSACTIONKEYS.range]?: string[];
    /**fee */
    [TRANSACTIONKEYS.fee]: string;
    /**signature */
    [TRANSACTIONKEYS.signature]: string;
    /**signSignature */
    [TRANSACTIONKEYS.signSignature]?: string;
    /**fromMagic */
    [TRANSACTIONKEYS.fromMagic]?: string;
    /**toMagic */
    [TRANSACTIONKEYS.toMagic]?: string;
    /**applyBlockHeight */
    [TRANSACTIONKEYS.applyBlockHeight]: number;
    /**effectiveBlockHeight */
    [TRANSACTIONKEYS.effectiveBlockHeight]: number;
    /**dappid */
    [TRANSACTIONKEYS.dappid]?: string;
    /**lns */
    [TRANSACTIONKEYS.lns]?: string;
    /**sourceIP */
    [TRANSACTIONKEYS.sourceIP]?: string;
    /**remark */
    [TRANSACTIONKEYS.remark]?: { [key: string]: string };
    /**asset */
    [TRANSACTIONKEYS.asset]: object;
    /**storageKey */
    [TRANSACTIONKEYS.storageKey]?: string;
    /**storageValue */
    [TRANSACTIONKEYS.storageValue]?: string;
    /**nonce */
    [TRANSACTIONKEYS.nonce]: number;
}

export interface CompressedTransactionAssetChange {
    /**accountType */
    [TRANSACTIONASSETCHANGEKEY.accountType]: number;
    /**sourceChainMagic */
    [TRANSACTIONASSETCHANGEKEY.sourceChainMagic]: string;
    /**assetType */
    [TRANSACTIONASSETCHANGEKEY.assetType]: string;
    /**assetPrealnum */
    [TRANSACTIONASSETCHANGEKEY.assetPrealnum]: string;
}

export interface CompressedAssetPrealnum {
    /**remainAssetNum */
    [TRANSACTIONASSETRESTNUMKEY.remainAssetNum]: string;
    /**frozenMainAssetNum */
    [TRANSACTIONASSETRESTNUMKEY.frozenMainAssetNum]: string;
}

export interface CompressedTransactionInBlock {
    /**height */
    [TRANSACTIONINBLOCKKEYS.height]: number;
    /**tIndex */
    [TRANSACTIONINBLOCKKEYS.tIndex]: number;
    /**transactionAssetChanges */
    [TRANSACTIONINBLOCKKEYS.transactionAssetChanges]: CompressedTransactionAssetChange[];
    /**assetRestNum */
    [TRANSACTIONINBLOCKKEYS.assetRestNum]?: CompressedAssetPrealnum;
    /**signature */
    [TRANSACTIONINBLOCKKEYS.signature]: string;
    /**transaction */
    [TRANSACTIONINBLOCKKEYS.transaction]: CompressedTransaction;
    /**signSignature */
    [TRANSACTIONINBLOCKKEYS.signSignature]?: string;
    /**addresses */
    [TRANSACTIONINBLOCKKEYS.addresses]: string[];
}
export interface CompressedTransactionInBlockWithoutTindex {
    /**height */
    [TRANSACTIONINBLOCKKEYS.height]: number;
    /**tIndex */
    [TRANSACTIONINBLOCKKEYS.tIndex]: number;
    /**transactionAssetChanges */
    [TRANSACTIONINBLOCKKEYS.transactionAssetChanges]: CompressedTransactionAssetChange[];
    /**assetRestNum */
    [TRANSACTIONINBLOCKKEYS.assetRestNum]?: CompressedAssetPrealnum;
    /**signature */
    [TRANSACTIONINBLOCKKEYS.signature]: string;
    /**transaction */
    [TRANSACTIONINBLOCKKEYS.transaction]: CompressedTransaction;
    /**signSignature */
    [TRANSACTIONINBLOCKKEYS.signSignature]?: string;
    /**addresses */
    [TRANSACTIONINBLOCKKEYS.addresses]: string[];
}
// #endregion

export const BFCHAIN_PC_DATABASE_READER_ARGS = {
    magic: Symbol("magic"),
    transactionHelper: Symbol("transactionHelper"),
};
