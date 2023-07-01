import * as fs from "node:fs";
import * as path from "node:path";
import { LicenseCreater } from "@bfchain/license";
import { TRANSACTION_TYPES_BASE } from "@bfchain/core";
import { NodeJsCryptoHelper, NodeJsKeypairHelper } from "@bfchain/coretools-helper-core";

const secretPath = path.resolve(process.cwd(), "./genesisSecrets");
const licenseJsonPath = path.resolve(process.cwd(), "./genesisInfosJson");

export class GenerateGenesisBlockLicense {
  private __licenseConfig: BFChainLicense.LicenseJSON = {
    companyName: "Instinct Blockchain Technology(Malta) Limited",
    creditNum: "C83898",
    companyLocation: "SmartCity Malta,SCM 01,Floor 4, 401, Ricasoli,ll-Kalkara,Malta",
    licenseExpiredHeight: "10000000000000000000000000000000000000000000000000000000000000000",
    maxPeerNum: "100000000000000000000000000000000",
    maxTPS: "10000000",
    transactionRange: [
      TRANSACTION_TYPES_BASE.SIGNATURE,
      TRANSACTION_TYPES_BASE.USERNAME,
      TRANSACTION_TYPES_BASE.DELEGATE,
      TRANSACTION_TYPES_BASE.ACCEPT_VOTE,
      TRANSACTION_TYPES_BASE.REJECT_VOTE,
      TRANSACTION_TYPES_BASE.VOTE,

      TRANSACTION_TYPES_BASE.ISSUE_ASSET,
      TRANSACTION_TYPES_BASE.TRANSFER_ASSET,
      TRANSACTION_TYPES_BASE.DESTROY_ASSET,
      TRANSACTION_TYPES_BASE.GIFT_ASSET,
      TRANSACTION_TYPES_BASE.GRAB_ASSET,
      TRANSACTION_TYPES_BASE.TRUST_ASSET,
      TRANSACTION_TYPES_BASE.SIGN_FOR_ASSET,
      TRANSACTION_TYPES_BASE.EMIGRATE_ASSET,
      TRANSACTION_TYPES_BASE.IMMIGRATE_ASSET,
      TRANSACTION_TYPES_BASE.TO_EXCHANGE_ASSET,
      TRANSACTION_TYPES_BASE.BE_EXCHANGE_ASSET,

      TRANSACTION_TYPES_BASE.REGISTER_CHAIN,
      TRANSACTION_TYPES_BASE.DAPP,
      TRANSACTION_TYPES_BASE.DAPP_PURCHASING,
      TRANSACTION_TYPES_BASE.MARK,
      TRANSACTION_TYPES_BASE.LOCATION_NAME,
      TRANSACTION_TYPES_BASE.SET_LNS_RECORD_VALUE,
      TRANSACTION_TYPES_BASE.SET_LNS_MANAGER,
      TRANSACTION_TYPES_BASE.ISSUE_ENTITY_FACTORY,
      TRANSACTION_TYPES_BASE.ISSUE_ENTITY_FACTORY_V1,
      TRANSACTION_TYPES_BASE.ISSUE_ENTITY,
      TRANSACTION_TYPES_BASE.DESTROY_ENTITY,
      TRANSACTION_TYPES_BASE.TO_EXCHANGE_SPECIAL_ASSET,
      TRANSACTION_TYPES_BASE.BE_EXCHANGE_SPECIAL_ASSET,

      TRANSACTION_TYPES_BASE.TRANSFER_ANY,
      TRANSACTION_TYPES_BASE.GIFT_ANY,
      TRANSACTION_TYPES_BASE.GRAB_ANY,

      TRANSACTION_TYPES_BASE.TO_EXCHANGE_ANY,
      TRANSACTION_TYPES_BASE.BE_EXCHANGE_ANY,

      TRANSACTION_TYPES_BASE.ISSUE_ENTITY_MULTI,

      TRANSACTION_TYPES_BASE.TO_EXCHANGE_ANY_MULTI,
      TRANSACTION_TYPES_BASE.BE_EXCHANGE_ANY_MULTI,

      TRANSACTION_TYPES_BASE.TO_EXCHANGE_ANY_MULTI_ALL,
      TRANSACTION_TYPES_BASE.BE_EXCHANGE_ANY_MULTI_ALL,

      TRANSACTION_TYPES_BASE.CUSTOM,

      TRANSACTION_TYPES_BASE.MULTIPLE,
      TRANSACTION_TYPES_BASE.PROMISE,
      TRANSACTION_TYPES_BASE.PROMISE_RESOLVE,
      TRANSACTION_TYPES_BASE.MACRO,
      TRANSACTION_TYPES_BASE.MACRO_CALL,

      TRANSACTION_TYPES_BASE.ISSUE_CERTIFICATE,
      TRANSACTION_TYPES_BASE.DESTROY_CERTIFICATE,
    ],
    assetRange: [],
    genesisBlockHash: "",
    genesisBlockMagic: "",
    assetName: "",
    chainName: "",
    publicKey: "",
    signature: "",
  };

  private __licenseSecret: string;

  private __assetType: string;
  private __blockPerRound: number;
  private __forgeInterval: number;
  private __saveToFile = false;

  private __netType: string;

  private __keypairJson!: {
    secret: string;
    secretKey: string;
    publicKey: string;
  };

  constructor(
    options: BFChainCoreTools.LicenseConfigOptions,
    blockInfo: BFChainCoreTools.BlockInfoModel,
    netType: string,
  ) {
    const {
      companyName,
      creditNum,
      companyLocation,
      licenseExpiredHeight,
      maxPeerNum,
      maxTPS,
      transactionRange,
      assetRange,
      licenseSecret,
      saveToFile,
    } = options;

    companyName && (this.__licenseConfig.companyName = companyName);
    creditNum && (this.__licenseConfig.creditNum = creditNum);
    companyLocation && (this.__licenseConfig.companyLocation = companyLocation);
    licenseExpiredHeight && (this.__licenseConfig.licenseExpiredHeight = licenseExpiredHeight);
    maxPeerNum && (this.__licenseConfig.maxPeerNum = maxPeerNum);
    maxTPS && (this.__licenseConfig.maxTPS = maxTPS);
    transactionRange && (this.__licenseConfig.transactionRange = transactionRange);
    assetRange && (this.__licenseConfig.assetRange = assetRange);
    saveToFile !== undefined && (this.__saveToFile = saveToFile);

    if (!licenseSecret) {
      throw new Error("Config licenseSecret is required");
    }
    this.__licenseSecret = licenseSecret;

    const { chainName, assetType, magic, blockPerRound, forgeInterval, signature } = blockInfo;
    if (!chainName) {
      throw new Error("BlockInfo chainName is required");
    }
    this.__licenseConfig.chainName = chainName;

    if (!assetType) {
      throw new Error("BlockInfo assetType is required");
    }
    this.__assetType = assetType;
    this.__licenseConfig.assetName = assetType;

    if (!magic) {
      throw new Error("BlockInfo magic is required");
    }
    this.__licenseConfig.genesisBlockMagic = magic;

    if (!blockPerRound) {
      throw new Error("BlockInfo blockPerRound is required");
    }
    this.__blockPerRound = blockPerRound;

    if (!forgeInterval) {
      throw new Error("BlockInfo forgeInterval is required");
    }
    this.__forgeInterval = forgeInterval;

    if (!signature) {
      throw new Error("BlockInfo signature is required");
    }
    this.__licenseConfig.genesisBlockHash = signature;

    if (!netType) {
      throw new Error("NetType is required");
    }
    this.__netType = netType;
  }

  /**
   * 生成创世块证书
   *
   */
  async createLicense(licenseConfig = this.__licenseConfig, licenseSecret = this.__licenseSecret) {
    const keypair = await NodeJsKeypairHelper.create(
      await NodeJsCryptoHelper.sha256().update(licenseSecret).digest(),
    );

    const keypairJson = {
      secret: licenseSecret,
      secretKey: keypair.secretKey.toString("hex"),
      publicKey: keypair.publicKey.toString("hex"),
    };

    this.__keypairJson = keypairJson;

    console.log(`私钥为 ${keypairJson.secret}`);
    console.log(`公钥为 ${keypairJson.publicKey}`);

    const licenseCreater = new LicenseCreater(licenseConfig, keypair, NodeJsKeypairHelper);

    const licenseJson = licenseCreater.sign();
    console.log("创建新的证书完成");

    if (this.__saveToFile) {
      if (!fs.existsSync(licenseJsonPath)) {
        fs.mkdirSync(licenseJsonPath, { recursive: true });
      }

      const { __assetType, __blockPerRound, __forgeInterval, __netType } = this;
      const formatAssetType = __assetType.toLowerCase();
      const licenseName = `${formatAssetType}-license-${__netType}-${__blockPerRound}b-${__forgeInterval}s.json`;
      fs.writeFileSync(`${licenseJsonPath}/${licenseName}`, JSON.stringify(licenseJson, null, 4));
      console.log(`写入新的证书完成, ${licenseName}`);

      if (!fs.existsSync(secretPath)) {
        fs.mkdirSync(secretPath, { recursive: true });
      }

      const licenseSecretName = `${formatAssetType}-licenseSecret-${__netType}-${__blockPerRound}b-${__forgeInterval}s.json`;
      fs.writeFileSync(`${secretPath}/${licenseSecretName}`, JSON.stringify(keypairJson, null, 4));
      console.log(`写入公私钥信息完成, ${licenseSecretName}`);
    }

    return licenseJson;
  }

  async getKeypairJson() {
    if (!this.__keypairJson) {
      const keypair = await NodeJsKeypairHelper.create(
        await NodeJsCryptoHelper.sha256().update(this.__licenseSecret).digest(),
      );
      this.__keypairJson = {
        secret: this.__licenseSecret,
        secretKey: keypair.secretKey.toString("hex"),
        publicKey: keypair.publicKey.toString("hex"),
      };
    }
    return this.__keypairJson;
  }
}
