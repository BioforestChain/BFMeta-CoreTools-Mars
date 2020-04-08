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
    netType = this.netType,
    chainAssetType = this.chainAssetType,
    forgeInterval = this.forgeInterval,
    blockPerRound = this.blockPerRound,
  ) {
    return `${chainAssetType}-genesisBlock-${netType}-${blockPerRound}b-${forgeInterval}s.json`;
  }

  getGenesisBlockLicenseName(
    netType = this.netType,
    chainAssetType = this.chainAssetType,
    forgeInterval = this.forgeInterval,
    blockPerRound = this.blockPerRound,
  ) {
    return `${chainAssetType}-license-${netType}-${blockPerRound}b-${forgeInterval}s.json`;
  }

  getGenesisBlockList(rootPath = defaultPath) {
    if (!fs.existsSync(rootPath)) {
      throw new Error(`Genesis block directory not exists, ${rootPath}`);
    }
    const files = fs.readdirSync(rootPath);
    return files;
  }

  getGenesisBlockFile(options: Required<BFChainCoreTools.ConfigOptions>, rootPath = defaultPath) {
    const genesisBlockName = this.getGenesisBlockName(...(options as any));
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
    const genesisBlockName = this.getGenesisBlockName();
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

    const licenseName = this.getGenesisBlockLicenseName();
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
