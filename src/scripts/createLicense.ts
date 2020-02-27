import * as fs from "fs";
import * as path from "path";
import { LicenseHelper } from "../helper";

const defaultPath = path.resolve(__dirname, "../genesisBlock");

type BlockInfo = {
    assetType: string;
    blockPerRound: number;
    forgeInterval: number;
};

function createLicense(
    licenseOptions: BFChainGenesisBlock.LicenseConfigOptions,
    genesisBlock: BFChainCore.BlockJSON<BFChainCore.GenesisBlockRemarkJSON>,
    netType: string
) {
    const remark = genesisBlock.remark;
    const licenseHelper = new LicenseHelper(
        licenseOptions,
        {
            magic: remark.magic,
            assetType: remark.assetType.toLowerCase(),
            blockPerRound: remark.blockPerRound,
            forgeInterval: remark.forgeInterval,
            signature: genesisBlock.signature,
        },
        netType
    );

    licenseHelper.createLicense();
}

function createOneLicense(options: BFChainGenesisBlock.LicenseConfigOptions, blockInfo: BlockInfo, netType: string) {
    const filename = `${blockInfo.assetType}-genesisBlock-${blockInfo.blockPerRound}b-${blockInfo.forgeInterval}s.json`;
    const filepath = `${defaultPath}/${filename}`;
    if (!fs.existsSync(filepath)) {
        throw new Error(`genesisBlock not exists, ${filename}`);
    }
    const genesisBlock: BFChainCore.BlockJSON<BFChainCore.GenesisBlockRemarkJSON> = JSON.parse(fs.readFileSync(filepath).toString());
    createLicense(options, genesisBlock, netType);
}

function createTwoLicense(options: BFChainGenesisBlock.LicenseConfigOptions) {
    const files = fs.readdirSync(defaultPath);
    for (const file of files) {
        if (file.includes("genesisBlock")) {
            const nameArray = file.split("-");
            const filepath = `${defaultPath}/${file}`;
            const genesisBlock: BFChainCore.BlockJSON<BFChainCore.GenesisBlockRemarkJSON> = JSON.parse(fs.readFileSync(filepath).toString());
            createLicense(options, genesisBlock, nameArray[2]);
        }
    }
}

(() => {
    const one = false;

    const options: BFChainGenesisBlock.LicenseConfigOptions = {
        licenseSecret: "123",
    };

    if (one) {
        const netType = "testnet";

        const blockInfo = {
            assetType: "bft",
            blockPerRound: 57,
            forgeInterval: 128,
        };

        createOneLicense(options, blockInfo, netType);
    }

    createTwoLicense(options);
})();
