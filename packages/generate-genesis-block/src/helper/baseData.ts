import { BNID_TYPE, TPOW_AUXILIARY_SYMBOL, TPOW_PARAMETER, TPOW_OPERATOR } from "@bfchain/core";

export const testnet: BFChainCore.GenesisAssetJSON = {
  chainName: "bfmetatest",
  assetType: "BFMTEST",
  magic: "00F0Y",
  bnid: BNID_TYPE.TESTNET,
  beginEpochTime: new Date(new Date().setHours(0, 0, 0, 0)).getTime(),
  // beginEpochTime: new Date(new Date("2022-11-1").setHours(22, 10, 0, 0)).getTime(),
  genesisLocationName: "bfmtest.bfmetatest",
  genesisAmount: "10000000000000000",
  minTransactionFeePerByte: {
    numerator: 3,
    denominator: 1,
  },
  maxTPSPerBlock: 1000,
  maxTransactionSize: 409600,
  maxBlockSize: 838860800,
  consessusBeforeSyncBlockDiff: 7,
  maxDelegateTxsPerRound: 10,
  maxGrabTimesOfGiftAsset: 1000000,
  maxVotesPerBlock: 100,
  voteMinChainAsset: "1000",
  issueAssetMinChainAsset: "100000000",
  maxMultipleOfAssetAndMainAsset: {
    numerator: "100000",
    denominator: "1",
  },
  issueEntityFactoryMinChainAsset: "100000",
  maxMultipleOfEntityAndMainAsset: {
    numerator: "1000",
    denominator: "1",
  },
  registerChainMinChainAsset: "1000000000000",
  maxApplyAndConfirmedBlockHeightDiff: 40500,
  blockPerRound: 57,
  delegates: 114,
  whetherToAllowDelegateContinusElections: false,
  forgeInterval: 64,
  rewardPercent: {
    votePercent: {
      numerator: 6,
      denominator: 10,
    },
    forgePercent: {
      numerator: 4,
      denominator: 10,
    },
  },
  ports: {
    port: 19000,
    scan_peer_port: 19006,
  },
  rewardPerBlock: {
    heights: [1, 9855000, 40145000],
    rewards: ["0", "4000000000", "2000000000", "0"],
  },
  maxBeginBalance: "0",
  maxTxCount: 0,
  rate: "0",
  // tpowDiffFormula: `${TPOW_AUXILIARY_SYMBOL.LEFT_BRACKET} ${TPOW_PARAMETER.ACCOUNT_PARTICIPATION} ${TPOW_OPERATOR.MULTIPLY} ${TPOW_PARAMETER.ACCOUNT_NUMBER_OF_TRANSACTION_IN_BLOCK} ${TPOW_AUXILIARY_SYMBOL.RIGHT_BRACKET}`,
  // 难度豁免，默认 57，生成子链时允许配置，是正整数
  tpowOfWorkExemptionBlocks: 1000000,
  newDelegates: [],
  nextRoundDelegates: [],
  accountParticipationWeightRatio: {
    balanceWeight: 5000,
    numberOfTransactionsWeight: 1,
  },
  blockParticipationWeightRatio: {
    balanceWeight: 5000,
    numberOfTransactionsWeight: 1,
  },
  averageComputingPower: 125,
  transactionPowOfWorkConfig: {
    growthFactor: { numerator: "2718281828459045", denominator: "1000000000000000" },
    participationRatio: { numerator: 1, denominator: 1 },
  },
  maxBlobSizePerTransaction: 1024 * 1024 * 1024,
};

export const mainnet: BFChainCore.GenesisAssetJSON = {
  chainName: "bfmeta",
  assetType: "BFM",
  magic: "UUFFM",
  bnid: BNID_TYPE.MAINNET,
  beginEpochTime: new Date(new Date("2023-01-20").setHours(22, 10, 0, 0)).getTime(),
  genesisLocationName: "bfm.bfmeta",
  genesisAmount: "10000000000000000",
  minTransactionFeePerByte: {
    numerator: 3,
    denominator: 1,
  },
  maxTPSPerBlock: 1000,
  maxTransactionSize: 409600,
  maxBlockSize: 838860800,
  consessusBeforeSyncBlockDiff: 7,
  maxDelegateTxsPerRound: 10,
  maxGrabTimesOfGiftAsset: 1000000,
  maxVotesPerBlock: 100,
  voteMinChainAsset: "1000",
  issueAssetMinChainAsset: "100000000",
  maxMultipleOfAssetAndMainAsset: {
    numerator: "100000",
    denominator: "1",
  },
  issueEntityFactoryMinChainAsset: "100000",
  maxMultipleOfEntityAndMainAsset: {
    numerator: "1000",
    denominator: "1",
  },
  registerChainMinChainAsset: "1000000000000",
  maxApplyAndConfirmedBlockHeightDiff: 40500,
  blockPerRound: 57,
  delegates: 114,
  whetherToAllowDelegateContinusElections: false,
  forgeInterval: 64,
  rewardPercent: {
    votePercent: {
      numerator: 6,
      denominator: 10,
    },
    forgePercent: {
      numerator: 4,
      denominator: 10,
    },
  },
  ports: {
    port: 22000,
    scan_peer_port: 22006,
  },
  rewardPerBlock: {
    heights: [48712, 9806288, 40193712],
    rewards: ["0", "4000000000", "2000000000", "0"],
  },
  maxBeginBalance: "0",
  maxTxCount: 0,
  rate: "0",
  // tpowDiffFormula: `${TPOW_AUXILIARY_SYMBOL.LEFT_BRACKET} ${TPOW_PARAMETER.ACCOUNT_PARTICIPATION} ${TPOW_OPERATOR.MULTIPLY} ${TPOW_PARAMETER.ACCOUNT_NUMBER_OF_TRANSACTION_IN_BLOCK} ${TPOW_AUXILIARY_SYMBOL.RIGHT_BRACKET}`,
  // 难度豁免，默认 57，生成子链时允许配置，是正整数
  tpowOfWorkExemptionBlocks: 1,
  newDelegates: [],
  nextRoundDelegates: [],
  accountParticipationWeightRatio: {
    balanceWeight: 5000,
    numberOfTransactionsWeight: 1,
  },
  blockParticipationWeightRatio: {
    balanceWeight: 5000,
    numberOfTransactionsWeight: 1,
  },
  averageComputingPower: 125,
  transactionPowOfWorkConfig: {
    growthFactor: { numerator: "2718281828459045", denominator: "1000000000000000" },
    participationRatio: { numerator: 1, denominator: 1 },
  },
  maxBlobSizePerTransaction: 1024 * 1024 * 1024,
};
