import * as fs from "fs";
import * as path from "path";
import { BNID_TYPE } from "@bfchain/core";
const defaultPath = path.resolve(__dirname, "./genesisBlock");

export class BFChainGenesisBlock {
    private netType = "mainnet";
    private chainName = "bfchain";
    private chainAssetType = "bft";
    private blockPerRound = 57;
    private forgeInterval = 128;

    constructor(options?: BFChainGenesisBlock.ConfigOptions) {
        if (options) {
            const { bnidType, chainName, chainAssetType, forgeInterval, blockPerRound } = options;
            bnidType && bnidType === BNID_TYPE.TESTNET && (this.netType = "testnet");
            chainName && (this.chainName = chainName.toLowerCase());
            chainAssetType && (this.chainAssetType = chainAssetType.toLowerCase());
            forgeInterval && (this.forgeInterval = Number(forgeInterval));
            blockPerRound && (this.blockPerRound = Number(blockPerRound));
        }
    }

    getGenesisInfo() {
        const { netType, chainName, chainAssetType, forgeInterval, blockPerRound } = this;
        const genesisBlockName = `${chainAssetType}-genesisBlock-${netType}-${blockPerRound}b-${forgeInterval}s.json`;
        const genesisBlockPath = `${defaultPath}/${genesisBlockName}`;

        if (!fs.existsSync(genesisBlockPath)) {
            throw new Error(`Genesis block not exists, ${genesisBlockName}`);
        }

        const genesisBlock: BFChainCore.BlockJSON<BFChainCore.GenesisBlockRemarkJSON> = require(genesisBlockPath);

        if (!genesisBlock) {
            throw new Error(`Failed to get genesisBlock, ${genesisBlockName}`);
        }

        const blockChainName = genesisBlock.remark.chainName.toLowerCase();
        if (blockChainName !== chainName) {
            throw new Error(`GenesisBlock chainName not match, expected ${chainName}, actually ${blockChainName}`);
        }

        const licenseName = `${chainAssetType}-license-${netType}-${blockPerRound}b-${forgeInterval}s.json`;
        const licensePath = `${defaultPath}/${licenseName}`;

        if (!fs.existsSync(licensePath)) {
            throw new Error(`Genesis block license not exists, ${licenseName}`);
        }

        const license: BFChainLicense.LicenseJSON = require(licensePath);
        return {
            license,
            genesisBlock,
        };
    }
}
