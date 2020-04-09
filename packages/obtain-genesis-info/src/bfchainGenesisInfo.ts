import * as fs from "fs";
import * as path from "path";
import { BNID_TYPE } from "@bfchain/core";
const defaultPath = path.resolve(__dirname, "./genesisInfos");

export class BFChainGenesisInfo {
  private netType = "mainnet";
  private chainName = "bfchain";
  private chainAssetType = "bft";
  private blockPerRound = 57;
  private forgeInterval = 128;

  constructor(options?: BFChainCoreTools.ConfigOptions) {
    if (options) {
      const { bnidType, chainName, chainAssetType, forgeInterval, blockPerRound } = options;
      bnidType && bnidType === BNID_TYPE.TESTNET && (this.netType = "testnet");
      chainName && (this.chainName = chainName.toLowerCase());
      chainAssetType && (this.chainAssetType = chainAssetType.toLowerCase());
      forgeInterval && (this.forgeInterval = Number(forgeInterval));
      blockPerRound && (this.blockPerRound = Number(blockPerRound));
    }
  }

  getGenesisBlockName(
    options: Pick<
      Required<BFChainCoreTools.ConfigOptions>,
      "bnidType" | "chainAssetType" | "blockPerRound" | "forgeInterval"
    >,
  ) {
    const netType = options.bnidType === BNID_TYPE.MAINNET ? "mainnet" : "testnet";
    return `${options.chainAssetType}-genesisBlock-${netType}-${options.blockPerRound}b-${options.forgeInterval}s.json`;
  }

  getGenesisBlockLicenseName(
    options: Pick<
      Required<BFChainCoreTools.ConfigOptions>,
      "bnidType" | "chainAssetType" | "blockPerRound" | "forgeInterval"
    >,
  ) {
    const netType = options.bnidType === BNID_TYPE.MAINNET ? "mainnet" : "testnet";
    return `${options.chainAssetType}-license-${netType}-${options.blockPerRound}b-${options.forgeInterval}s.json`;
  }

  getGenesisBlockList(rootPath = defaultPath) {
    if (!fs.existsSync(rootPath)) {
      throw new Error(`Genesis block directory not exists, ${rootPath}`);
    }
    const files = fs.readdirSync(rootPath);
    return files;
  }

  getGenesisBlockFile(genesisBlockName: string, rootPath = defaultPath) {
    const genesisBlockPath = `${rootPath}/${genesisBlockName}`;
    if (!fs.existsSync(genesisBlockPath)) {
      throw new Error(`Genesis block not exists, ${genesisBlockName}`);
    }
    const genesisBlockData = fs.readFileSync(genesisBlockPath);
    if (!genesisBlockData) {
      throw new Error(`Failed to get genesisBlock, ${genesisBlockName}`);
    }
    const genesisBlock: BFChainCore.BlockJSON<BFChainCore.GenesisBlockRemarkJSON> = JSON.parse(
      genesisBlockData.toString(),
    );
    return genesisBlock;
  }

  getGenesisInfo(rootPath = defaultPath) {
    const { chainName } = this;
    const genesisBlockName = `${this.chainAssetType}-genesisBlock-${this.netType}-${this.blockPerRound}b-${this.forgeInterval}s.json`;
    const genesisBlockPath = `${rootPath}/${genesisBlockName}`;
    if (!fs.existsSync(genesisBlockPath)) {
      throw new Error(`Genesis block not exists, ${genesisBlockName}`);
    }
    // 前端请求方式
    // fetch(genesisBlockPath)
    //   .then(res => {})
    //   .catch();
    const genesisBlockData = fs.readFileSync(genesisBlockPath);
    if (!genesisBlockData) {
      throw new Error(`Failed to get genesisBlock, ${genesisBlockName}`);
    }
    const genesisBlock: BFChainCore.BlockJSON<BFChainCore.GenesisBlockRemarkJSON> = JSON.parse(
      genesisBlockData.toString(),
    );
    const blockChainName = genesisBlock.remark.chainName.toLowerCase();
    if (blockChainName !== chainName) {
      throw new Error(
        `GenesisBlock chainName not match, expected ${chainName}, actually ${blockChainName}`,
      );
    }

    const licenseName = `${this.chainAssetType}-license-${this.netType}-${this.blockPerRound}b-${this.forgeInterval}s.json`;
    const licensePath = `${rootPath}/${licenseName}`;

    if (!fs.existsSync(licensePath)) {
      throw new Error(`Genesis block license not exists, ${licenseName}`);
    }
    const licenseData = fs.readFileSync(licensePath);
    if (!licenseData) {
      throw new Error(`Failed to get license, ${licenseName}`);
    }
    const license: BFChainLicense.LicenseJSON = JSON.parse(licenseData.toString());

    return {
      license,
      genesisBlock,
    };
  }
}
