import { BNID_TYPE, GIFT_DISTRIBUTION_RULE } from "@bfchain/core";
import { BFChainGenesisInfo, FORGE_INTERVAL, CoreHelper, myGiftAsset } from "@bfchain/coretools";
import type {} from "@bfchain/coretools";

(async () => {
  const configOptions: BFChainCoreTools.ConfigOptions = {
    bnidType: BNID_TYPE.TESTNET,
    chainName: "bfchain",
    chainAssetType: "bft",
    blockPerRound: 57,
    forgeInterval: FORGE_INTERVAL["10_SECONDS"],
  };

  const coreHelper = new CoreHelper();

  const bfchainGenesisBlock = new BFChainGenesisInfo(configOptions);

  const { genesisBlock, license } = await bfchainGenesisBlock.getGenesisInfo();

  const bfchainCore = coreHelper.getBFChainCoreFactory("testnet", genesisBlock);

  const secret = "qqq";

  const secondSecret = "www";

  const keypair = await bfchainCore.accountBaseHelper.createSecretKeypair(secret);

  const secondKeypair = await bfchainCore.accountBaseHelper.createSecondSecretKeypair(
    secret,
    secondSecret,
  );

  const txBody: BFChainCoreTools.MyTransactionOptions = {
    version: 1,
    publicKey: keypair.publicKey.toString("hex"),
    secondPublicKey: secondKeypair.publicKey.toString("hex"),
    subEnvParams: {},
    maxFee: "666",
    timestamp: 6666,
    fee: "440000",
    applyBlockHeight: 888,
    remark: { remark: "create giftAsset" },
    dappid: "",
    lns: "",
    sourceIP: "127.0.0.1",
    effectiveBlockHeight: 888 + 20,
  };
  const giftAsset: BFChainCore.GiftAssetJSON = {
    cipherPublicKeys: [] as string[],
    sourceChainName: bfchainCore.config.chainName,
    sourceChainMagic: bfchainCore.config.magic,
    assetType: "BFT", // 交易的资产类型
    amount: "100", // 交易资产数量
    // unitReserveFee: "1000",
    totalGrabableTimes: 10,
    giftDistributionRule: GIFT_DISTRIBUTION_RULE.AVERAGE,
  };
  const ciphertexts = ["eee"];
  const bytes = await myGiftAsset.getBytesWithoutSign(txBody, { giftAsset }, bfchainCore);

  const signature = (
    await bfchainCore.asymmetricHelper.detachedSign(bytes, keypair.secretKey)
  ).toString("hex");

  const yy = myGiftAsset.getBytesWithSign(bytes, signature, bfchainCore);

  const signSignature = (
    await bfchainCore.asymmetricHelper.detachedSign(yy, secondKeypair.secretKey)
  ).toString("hex");

  const txBody1: BFChainCoreTools.MyTransactionArgv = {
    secret,
    secondSecretInfo: {
      secondSecret,
      useOld: false,
    },
    subEnvParams: {},
    maxFee: "666",
    version: 1,
    timestamp: 6666,
    fee: "440000",
    applyBlockHeight: 888,
    remark: { remark: "create giftAsset" },
    dappid: "",
    lns: "",
    sourceIP: "127.0.0.1",
    effectiveBlockHeight: 888 + 20,
  };

  giftAsset.cipherPublicKeys = [];
  const txJson = (
    await myGiftAsset.generateGiftAsset(
      txBody1,
      giftAsset,
      ciphertexts,
      {
        round: 1,
        equity: "0",
        txCount: 0,
      },
      bfchainCore,
    )
  ).toJSON();
  console.log(`signature ${signature === txJson.signature}`);
  console.log(`signSignature ${signSignature === txJson.signSignature}`);
})();
