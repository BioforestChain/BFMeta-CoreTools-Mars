import * as fs from "node:fs";
import * as path from "node:path";
import { GenerateGenesisBlockLicense } from "../generateGenesisBlockLicense";

const defaultPath = path.resolve(process.cwd(), "./genesisInfosJSON");

type BlockInfo = {
  assetType: string;
  blockPerRound: number;
  forgeInterval: number;
};

function createLicense(
  licenseOptions: BFChainCoreTools.LicenseConfigOptions,
  genesisBlock: BFChainCore.BlockJSON<BFChainCore.GenesisBlockAssetJSON>,
  netType: string,
) {
  const genesisAsset = genesisBlock.asset.genesisAsset;
  const { chainName, assetType, magic, blockPerRound, forgeInterval } = genesisAsset;
  licenseOptions.assetRange = [`${magic}/${assetType}`, `${magic}/FTT`];
  const licenseHelper = new GenerateGenesisBlockLicense(
    licenseOptions,
    {
      chainName,
      assetType,
      magic,
      blockPerRound,
      forgeInterval,
      signature: genesisBlock.signature,
    },
    netType,
  );

  licenseHelper.createLicense();
}

function createOneLicense(
  options: BFChainCoreTools.LicenseConfigOptions,
  blockInfo: BlockInfo,
  netType: string,
) {
  const filename = `${blockInfo.assetType}-genesisBlock-${blockInfo.blockPerRound}b-${blockInfo.forgeInterval}s.json`;
  const filepath = `${defaultPath}/${filename}`;
  if (!fs.existsSync(filepath)) {
    throw new Error(`genesisBlock not exists, ${filename}`);
  }
  const genesisBlock: BFChainCore.BlockJSON<BFChainCore.GenesisBlockAssetJSON> = JSON.parse(
    fs.readFileSync(filepath).toString(),
  );
  createLicense(options, genesisBlock, netType);
}

function createTwoLicense(options: BFChainCoreTools.LicenseConfigOptions) {
  const files = fs.readdirSync(defaultPath);
  for (const file of files) {
    if (file.includes("genesisBlock")) {
      const nameArray = file.split("-");
      const filepath = `${defaultPath}/${file}`;
      const genesisBlock: BFChainCore.BlockJSON<BFChainCore.GenesisBlockAssetJSON> = JSON.parse(
        fs.readFileSync(filepath).toString(),
      );
      createLicense(options, genesisBlock, nameArray[2]);
    }
  }
}

(() => {
  const one = false;

  const options: BFChainCoreTools.LicenseConfigOptions = {
    licenseSecret: "123",
    saveToFile: true,
  };

  if (one) {
    const netType = "testnet";

    const blockInfo = {
      assetType: "bft",
      blockPerRound: 57,
      forgeInterval: 64,
    };

    createOneLicense(options, blockInfo, netType);
  }

  createTwoLicense(options);
})();
