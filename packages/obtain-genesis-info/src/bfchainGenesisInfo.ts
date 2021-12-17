import * as fs from "fs";
import * as path from "path";
import { Reader } from "@bfchain/protobuf";
import { GENESIS_INFO_FILE_SUFFIX } from "./genesisInfo.constants";
import { BNID_TYPE, BFChainCore } from "@bfchain/core";
import { CoreHelper } from "@bfchain/coretools-helper-core";

const defaultPath = path.resolve(__dirname, "./genesisInfos");

export class BFChainGenesisInfo {
  private __netType = "mainnet";
  private __chainName = "bfchain";
  private __chainAssetType = "bft";
  private __blockPerRound = 57;
  private __forgeInterval = 128;
  // FIXME: 临时改成读取 json 文件
  // private __fileSuffix = GENESIS_INFO_FILE_SUFFIX.FILE_JS;
  private __fileSuffix = GENESIS_INFO_FILE_SUFFIX.FILE_JSON;

  private __core: BFChainCore;

  constructor(options?: BFChainCoreTools.ConfigOptions) {
    if (options) {
      const { bnidType, chainName, chainAssetType, forgeInterval, blockPerRound, fileSuffix } =
        options;
      bnidType && bnidType === BNID_TYPE.TESTNET && (this.__netType = "testnet");
      chainName && (this.__chainName = chainName.toLowerCase());
      chainAssetType && (this.__chainAssetType = chainAssetType.toLowerCase());
      forgeInterval && (this.__forgeInterval = Number(forgeInterval));
      blockPerRound && (this.__blockPerRound = Number(blockPerRound));
      fileSuffix && (this.__fileSuffix = fileSuffix);
    }

    const coreHelper = new CoreHelper();
    this.__core = coreHelper.getBFChainCoreFactory("testnet", {
      asset: {
        genesisAsset: {
          chainName: "bfchain",
          assetType: "BFT",
          magic: "E00EI",
          bnid: BNID_TYPE.TESTNET,
          rewardPerBlock: {
            heights: [1],
            rewards: ["888", "0"],
          },
        },
      },
    } as any);
  }

  getGenesisBlockName(
    options: Pick<
      Required<BFChainCoreTools.ConfigOptions>,
      "bnidType" | "chainAssetType" | "blockPerRound" | "forgeInterval"
    >,
  ) {
    const netType = options.bnidType === BNID_TYPE.MAINNET ? "mainnet" : "testnet";
    return `${options.chainAssetType}-genesisBlock-${netType}-${options.blockPerRound}b-${options.forgeInterval}s${this.__fileSuffix}`;
  }

  getGenesisBlockLicenseName(
    options: Pick<
      Required<BFChainCoreTools.ConfigOptions>,
      "bnidType" | "chainAssetType" | "blockPerRound" | "forgeInterval"
    >,
  ) {
    const netType = options.bnidType === BNID_TYPE.MAINNET ? "mainnet" : "testnet";
    return `${options.chainAssetType}-license-${netType}-${options.blockPerRound}b-${options.forgeInterval}s${this.__fileSuffix}`;
  }

  getGenesisBlockList(rootPath = defaultPath) {
    if (!fs.existsSync(rootPath)) {
      throw new Error(`Genesis block directory not exists, ${rootPath}`);
    }
    const files = fs.readdirSync(rootPath);
    return files;
  }

  private async __readGenesisBlock(genesisBlockPath: string) {
    const genesisBlockData = fs.readFileSync(genesisBlockPath);
    if (!genesisBlockData) {
      throw new Error(`Failed to get genesisBlock, ${genesisBlockPath}`);
    }
    let genesisBlock!: BFChainCore.BlockJSON<BFChainCore.GenesisBlockAssetJSON>;
    const blockString = genesisBlockData.toString();
    if (genesisBlockPath.endsWith(GENESIS_INFO_FILE_SUFFIX.FILE_JS)) {
      const genesisBlockObj = new Function(
        "return " + blockString.slice(blockString.indexOf("= {") + 2),
      )();
      if (genesisBlockObj.type !== "Buffer") {
        throw new Error(`GenesisBlock must be a buffer ${genesisBlockPath}`);
      }

      const bytes = Buffer.from(genesisBlockObj);
      const reader = new Reader(bytes);
      reader.uint32();
      const version = reader.uint32(); // version

      const height = await this.__core.patchInstaller.getPatchEffectiveAfterHeightByVersion(
        version,
      );
      await this.__core.patchInstaller.changeHeight(height);

      genesisBlock = this.__core.block
        .parseBytesToSomeBlock(bytes)
        .toJSON() as BFChainCore.GenesisBlockJSON;
    } else {
      genesisBlock = JSON.parse(blockString);
    }
    return genesisBlock;
  }

  getGenesisBlockFile(genesisBlockName: string, rootPath = defaultPath) {
    const genesisBlockPath = `${rootPath}/${genesisBlockName}`;
    const genesisBlock = this.__readGenesisBlock(genesisBlockPath);
    return genesisBlock;
  }

  private __readGenesisBlockLicense(genesisBlockLicensePath: string) {
    const genesisBlockLicenseData = fs.readFileSync(genesisBlockLicensePath);
    if (!genesisBlockLicenseData) {
      throw new Error(`Failed to get genesisBlockLicense, ${genesisBlockLicensePath}`);
    }
    let genesisBlockLicense!: BFChainLicense.LicenseJSON;
    const genesisBlockLicenseString = genesisBlockLicenseData.toString();
    if (genesisBlockLicensePath.endsWith(GENESIS_INFO_FILE_SUFFIX.FILE_JS)) {
      const genesisBlockLicenseObj = new Function(
        "return " + genesisBlockLicenseString.slice(genesisBlockLicenseString.indexOf("= {") + 2),
      )();
      if (genesisBlockLicenseObj.type !== "Buffer") {
        throw new Error(`GenesisBlockLicense must be a buffer ${genesisBlockLicensePath}`);
      }
      genesisBlockLicense = JSON.parse(Buffer.from(genesisBlockLicenseObj).toString());
    } else {
      genesisBlockLicense = JSON.parse(genesisBlockLicenseString);
    }
    return genesisBlockLicense;
  }

  async getGenesisInfo(rootPath = defaultPath, suffix = this.__fileSuffix) {
    const { __chainName: chainName } = this;
    if (
      suffix !== GENESIS_INFO_FILE_SUFFIX.FILE_JS &&
      suffix !== GENESIS_INFO_FILE_SUFFIX.FILE_JSON
    ) {
      throw new Error(
        `Suffix can only be ${GENESIS_INFO_FILE_SUFFIX.FILE_JS} or ${GENESIS_INFO_FILE_SUFFIX.FILE_JSON}`,
      );
    }

    const genesisBlockName = `${this.__chainAssetType}-genesisBlock-${this.__netType}-${this.__blockPerRound}b-${this.__forgeInterval}s${suffix}`;
    const genesisBlockPath = `${rootPath}/${genesisBlockName}`;
    if (!fs.existsSync(genesisBlockPath)) {
      throw new Error(`Genesis block not exists, ${genesisBlockName}`);
    }
    const genesisBlock = await this.__readGenesisBlock(genesisBlockPath);
    const blockChainName = genesisBlock.asset.genesisAsset.chainName.toLowerCase();
    if (blockChainName !== chainName) {
      throw new Error(
        `GenesisBlock chainName not match, expected ${chainName}, actually ${blockChainName}`,
      );
    }

    const licenseName = `${this.__chainAssetType}-license-${this.__netType}-${this.__blockPerRound}b-${this.__forgeInterval}s${suffix}`;
    const licensePath = `${rootPath}/${licenseName}`;

    if (!fs.existsSync(licensePath)) {
      throw new Error(`Genesis block license not exists, ${licenseName}`);
    }
    const license = this.__readGenesisBlockLicense(licensePath);

    return {
      license,
      genesisBlock,
    };
  }

  // private async __readGenesisBlock(genesisBlockPath: string) {
  //   const genesisBlockData = fs.readFileSync(genesisBlockPath);
  //   if (!genesisBlockData) {
  //     throw new Error(`Failed to get genesisBlock, ${genesisBlockPath}`);
  //   }
  //   let genesisBlock!: BFChainCore.BlockJSON<BFChainCore.GenesisBlockAssetJSON>;
  //   const blockString = genesisBlockData.toString();
  //   if (genesisBlockPath.endsWith(GENESIS_INFO_FILE_SUFFIX.FILE_JS)) {
  //     const genesisBlockObj = new Function(
  //       "return " + blockString.slice(blockString.indexOf("= {") + 2),
  //     )();
  //     if (genesisBlockObj.type !== "Buffer") {
  //       throw new Error(`GenesisBlock must be a buffer ${genesisBlockPath}`);
  //     }

  //     const bytes = Buffer.from(genesisBlockObj);
  //     const reader = new Reader(bytes);
  //     reader.uint32();
  //     const version = reader.uint32(); // version

  //     const height = await this.__core.patchInstaller.getPatchEffectiveAfterHeightByVersion(
  //       version,
  //     );
  //     await this.__core.patchInstaller.changeHeight(height);

  //     genesisBlock = this.__core.block
  //       .parseBytesToSomeBlock(bytes)
  //       .toJSON() as BFChainCore.GenesisBlockJSON;
  //   } else {
  //     genesisBlock = JSON.parse(blockString);
  //   }
  //   return genesisBlock;
  // }

  // getGenesisBlockFile(genesisBlockName: string, rootPath = defaultPath) {
  //   const genesisBlockPath = `${rootPath}/${genesisBlockName}`;
  //   const genesisBlock = this.__readGenesisBlock(genesisBlockPath);
  //   return genesisBlock;
  // }

  // private __readGenesisBlockLicense(genesisBlockLicensePath: string) {
  //   const genesisBlockLicenseData = fs.readFileSync(genesisBlockLicensePath);
  //   if (!genesisBlockLicenseData) {
  //     throw new Error(`Failed to get genesisBlockLicense, ${genesisBlockLicensePath}`);
  //   }
  //   let genesisBlockLicense!: BFChainLicense.LicenseJSON;
  //   const genesisBlockLicenseString = genesisBlockLicenseData.toString();
  //   if (genesisBlockLicensePath.endsWith(GENESIS_INFO_FILE_SUFFIX.FILE_JS)) {
  //     const genesisBlockLicenseObj = new Function(
  //       "return " + genesisBlockLicenseString.slice(genesisBlockLicenseString.indexOf("= {") + 2),
  //     )();
  //     if (genesisBlockLicenseObj.type !== "Buffer") {
  //       throw new Error(`GenesisBlockLicense must be a buffer ${genesisBlockLicensePath}`);
  //     }
  //     genesisBlockLicense = JSON.parse(Buffer.from(genesisBlockLicenseObj).toString());
  //   } else {
  //     genesisBlockLicense = JSON.parse(genesisBlockLicenseString);
  //   }
  //   return genesisBlockLicense;
  // }

  // async getGenesisInfo(rootPath = defaultPath, suffix = this.__fileSuffix) {
  //   const { __chainName: chainName } = this;
  //   if (
  //     suffix !== GENESIS_INFO_FILE_SUFFIX.FILE_JS &&
  //     suffix !== GENESIS_INFO_FILE_SUFFIX.FILE_JSON
  //   ) {
  //     throw new Error(
  //       `Suffix can only be ${GENESIS_INFO_FILE_SUFFIX.FILE_JS} or ${GENESIS_INFO_FILE_SUFFIX.FILE_JSON}`,
  //     );
  //   }

  //   const genesisBlockName = `${this.__chainAssetType}-genesisBlock-${this.__netType}-${this.__blockPerRound}b-${this.__forgeInterval}s${suffix}`;
  //   const genesisBlockPath = `${rootPath}/${genesisBlockName}`;
  //   if (!fs.existsSync(genesisBlockPath)) {
  //     throw new Error(`Genesis block not exists, ${genesisBlockName}`);
  //   }
  //   const genesisBlock = await this.__readGenesisBlock(genesisBlockPath);
  //   const blockChainName = genesisBlock.asset.genesisAsset.chainName.toLowerCase();
  //   if (blockChainName !== chainName) {
  //     throw new Error(
  //       `GenesisBlock chainName not match, expected ${chainName}, actually ${blockChainName}`,
  //     );
  //   }

  //   const licenseName = `${this.__chainAssetType}-license-${this.__netType}-${this.__blockPerRound}b-${this.__forgeInterval}s${suffix}`;
  //   const licensePath = `${rootPath}/${licenseName}`;

  //   if (!fs.existsSync(licensePath)) {
  //     throw new Error(`Genesis block license not exists, ${licenseName}`);
  //   }
  //   const license = this.__readGenesisBlockLicense(licensePath);

  //   return {
  //     license,
  //     genesisBlock,
  //   };
  // }
}
