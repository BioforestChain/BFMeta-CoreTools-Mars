import { heights } from "./heights";
import { rewards } from "./rewards";
import { BNID_TYPE, TPOW_PARAMETER, TPOW_AUXILIARY_SYMBOL, TPOW_OPERATOR } from "@bfchain/core";

export const testnet: BFChainCore.GenesisAssetJSON = {
  chainName: "bfchain",
  assetType: "BFT",
  magic: "E00EI",
  bnid: BNID_TYPE.TESTNET,
  // beginEpochTime: new Date(new Date().setHours(0, 0, 0, 0)).getTime(),
  beginEpochTime: new Date(new Date("2020-08-13").setHours(16, 0, 0, 0)).getTime(),
  genesisLocationName: "ibt.bfchain",
  genesisAmount: "27182818284590452",
  minTransactionFeePerByte: {
    numerator: 100,
    denominator: 1024,
  },
  maxTPSPerBlock: 1000,
  maxTransactionSize: 409600,
  maxBlockSize: 838860800,
  consessusBeforeSyncBlockDiff: 7,
  maxDelegateTxsPerRound: 10,
  maxGrabTimesOfGiftAsset: 1000000,
  maxVotesPerBlock: 0,
  voteMinChainAsset: "0",
  issueAssetMinChainAsset: "5000000000000",
  maxMultipleOfAssetAndMainAsset: {
    numerator: "100000",
    denominator: "1",
  },
  issueEntityFactoryMinChainAsset: "10000000000000",
  registerChainMinChainAsset: "10000000000000",
  maxApplyAndConfirmedBlockHeightDiff: 259200,
  blockPerRound: 57,
  delegates: 114,
  whetherToAllowDelegateContinusElections: false,
  forgeInterval: 128,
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
    heights,
    rewards,
  },
  accountParticipationWeightRatio: {
    balanceWeight: 5000,
    numberOfTransactionsWeight: 1,
  },
  blockParticipationWeightRatio: {
    balanceWeight: 5000,
    numberOfTransactionsWeight: 1,
  },
  // tpowDiffFormula: `${TPOW_AUXILIARY_SYMBOL.LEFT_BRACKET}${TPOW_PARAMETER.ACCOUNT_PARTICIPATION} ${TPOW_OPERATOR.MULTIPLY} ${TPOW_PARAMETER.ACCOUNT_NUMBER_OF_TRANSACTION_IN_BLOCK}${TPOW_AUXILIARY_SYMBOL.RIGHT_BRACKET}`,
  tpowOfWorkExemptionBlocks: 10000000,
  averageComputingPower: 125,
  transactionPowOfWorkConfig: {
    growthFactor: { numerator: "2718281828459045", denominator: "1000000000000000" },
    participationRatio: { numerator: 1, denominator: 1 },
  },
  maxBeginBalance: "0",
  maxTxCount: 0,
  rate: "0",
  // 难度豁免，默认 57，生成子链时允许配置，是正整数
  newDelegates: [],
  nextRoundDelegates: [],
  maxMultipleOfEntityAndMainAsset: {
    numerator: "100000",
    denominator: "1",
  },
};

export const mainnet: BFChainCore.GenesisAssetJSON = {
  chainName: "bfchain",
  assetType: "BFT",
  magic: "NMQX0",
  bnid: BNID_TYPE.MAINNET,
  beginEpochTime: new Date(new Date("2020-08-13").setHours(16, 0, 0, 0)).getTime(),
  genesisLocationName: "ibt.bfchain",
  genesisAmount: "27182818284590452",
  minTransactionFeePerByte: {
    numerator: 100,
    denominator: 1024,
  },
  maxTPSPerBlock: 1000,
  maxTransactionSize: 409600,
  maxBlockSize: 838860800,
  consessusBeforeSyncBlockDiff: 7,
  maxDelegateTxsPerRound: 10,
  maxGrabTimesOfGiftAsset: 1000000,
  maxVotesPerBlock: 0,
  voteMinChainAsset: "0",
  issueAssetMinChainAsset: "5000000000000",
  maxMultipleOfAssetAndMainAsset: {
    numerator: "100000",
    denominator: "1",
  },
  issueEntityFactoryMinChainAsset: "10000000000000",
  registerChainMinChainAsset: "10000000000000",
  maxApplyAndConfirmedBlockHeightDiff: 20250,
  blockPerRound: 57,
  delegates: 114,
  whetherToAllowDelegateContinusElections: false,
  forgeInterval: 128,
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
    port: 9000,
    scan_peer_port: 9006,
  },
  rewardPerBlock: {
    heights,
    rewards,
  },
  accountParticipationWeightRatio: {
    balanceWeight: 5000,
    numberOfTransactionsWeight: 1,
  },
  blockParticipationWeightRatio: {
    balanceWeight: 5000,
    numberOfTransactionsWeight: 1,
  },
  // tpowDiffFormula: `${TPOW_AUXILIARY_SYMBOL.LEFT_BRACKET}${TPOW_PARAMETER.ACCOUNT_PARTICIPATION} ${TPOW_OPERATOR.MULTIPLY} ${TPOW_PARAMETER.ACCOUNT_NUMBER_OF_TRANSACTION_IN_BLOCK}${TPOW_AUXILIARY_SYMBOL.RIGHT_BRACKET}`,
  // 难度豁免，默认 57，生成子链时允许配置，是正整数
  tpowOfWorkExemptionBlocks: 1,
  averageComputingPower: 125,
  transactionPowOfWorkConfig: {
    growthFactor: { numerator: "2718281828459045", denominator: "1000000000000000" },
    participationRatio: { numerator: 1, denominator: 1 },
  },
  maxBeginBalance: "0",
  maxTxCount: 0,
  rate: "0",
  newDelegates: [],
  nextRoundDelegates: [],
  maxMultipleOfEntityAndMainAsset: {
    numerator: "100000",
    denominator: "1",
  },
};
