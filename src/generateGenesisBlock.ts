import * as fs from "fs";
import * as path from "path";
import { myGenesisBlock } from "./transaction";
import { baseHelper, testnet, mainnet, subTestnet, subMainnet, CHAIN_TYPE, LicenseHelper } from "./helper";
import { BFChainSecret, LANGUAGE_TYPE } from "@bfchain/secret";
import { BNID_TYPE, BFChainCore, _0 } from "@bfchain/core";
const config = baseHelper.getConfig();

const genesisBlockPath = path.resolve(__dirname, "./genesisBlock");
if (!fs.existsSync(genesisBlockPath)) {
    fs.mkdirSync(genesisBlockPath, { recursive: true });
}
const secretPath = path.resolve(__dirname, "../../secret");
if (!fs.existsSync(secretPath)) {
    fs.mkdirSync(secretPath, { recursive: true });
}

export class GenerateGenesisBlock {
    private netType = "testnet";
    private chainType = CHAIN_TYPE.MAIN_CHAIN;
    private useLocalSecret = true;
    private randomMagic = false;
    private secretLanguage = LANGUAGE_TYPE.ENGLISH;
    private baseData = testnet;

    private _bfchainCore!: BFChainCore;
    private _bfchainSecret!: BFChainSecret;

    private _genesisSecret: string = "";
    private _delegatesSecret: string[] = [];

    constructor(options?: BFChainGenesisBlock.GenerateBlockConfigOptins) {
        if (options) {
            const { bnidType, chainType, useLocalSecret, randomMagic, secretLanguage } = options;
            bnidType === BNID_TYPE.MAINNET && (this.netType = "mainnet");
            chainType === CHAIN_TYPE.SUB_CHAIN && (this.chainType = chainType);
            useLocalSecret !== undefined && (this.useLocalSecret = useLocalSecret);
            randomMagic && (this.randomMagic = randomMagic);
            secretLanguage && (this.secretLanguage = secretLanguage);
        }

        if (this.chainType === CHAIN_TYPE.MAIN_CHAIN) {
            if (this.netType === "mainnet") {
                this.baseData = mainnet;
            }
        } else {
            if (this.netType === "testnet") {
                this.baseData = subTestnet;
            } else {
                this.baseData = subMainnet;
            }
        }

        if (this.randomMagic) {
            this.baseData.magic = baseHelper.getRandomMagic();
        }

        if (this.useLocalSecret) {
            this._genesisSecret = config.genesisSecret;
            this._delegatesSecret = config.delegatesSecret;
        }
    }

    private async genesisSecret() {
        if (!this._genesisSecret) {
            this._genesisSecret = await this.bfchainSecret.generatePassphrase(this.secretLanguage);
        }
        return this._genesisSecret;
    }

    private async delegatesSecret() {
        const { baseData, secretLanguage, _delegatesSecret } = this;
        const { delegates } = baseData;
        if (_delegatesSecret.length > delegates) {
            return _delegatesSecret.slice(0, delegates);
        }
        if (_delegatesSecret.length < delegates) {
            const genesisSecret = await this.genesisSecret();
            do {
                const newSecret = await this.bfchainSecret.generatePassphrase(secretLanguage);
                if (newSecret !== genesisSecret) {
                    _delegatesSecret[_delegatesSecret.length] = newSecret;
                }
                if (_delegatesSecret.length === delegates) {
                    break;
                }
            } while (true);
        }
        return this._delegatesSecret;
    }

    get bfchainCore() {
        if (!this._bfchainCore) {
            this._bfchainCore = baseHelper.getBFChainCoreFactory(this.netType, {
                remark: this.baseData,
            } as any);
        }
        return this._bfchainCore;
    }

    get bfchainSecret() {
        if (!this._bfchainSecret) {
            this._bfchainSecret = new BFChainSecret(this.bfchainCore.cryptoHelper.md5());
        }
        return this._bfchainSecret;
    }

    /**
     * 生成创世块
     *
     */
    async generateGenesisBlock(license = true, licenseSecret = "123", blockPerRound = 57, forgeInterval = 128) {
        const { secretLanguage, baseData, bfchainCore } = this;
        baseData.blockPerRound = blockPerRound;
        baseData.forgeInterval = forgeInterval;
        const genesisSecret = await this.genesisSecret();
        const delegatesSecret = await this.delegatesSecret();
        await myGenesisBlock.generateGenesisBlock(
            {
                genesisSecret,
                delegatesSecret,
                lang: secretLanguage,
            },
            baseData,
            bfchainCore
        );
        console.log("创建新的创世块完成");
        myGenesisBlock.saveGenesisBlock(genesisBlockPath);
        console.log(`写入创世块完成, ${genesisBlockPath}`);
        myGenesisBlock.saveAllAccounts(secretPath);
        console.log(`写入私钥信息完成, ${secretPath}`);
        if (license) {
            this.createLicense({ licenseSecret });
        }
    }

    /**
     * 生成创世块运行许可证
     *
     * @param licenseOptions
     */
    createLicense(licenseOptions: BFChainGenesisBlock.LicenseConfigOptions) {
        const genesisBlock = myGenesisBlock.getGenesisBlock();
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
            this.netType
        );

        licenseHelper.createLicense();
    }
}
