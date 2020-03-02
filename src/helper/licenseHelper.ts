import * as fs from "fs";
import * as path from "path";
import { LicenseCreater } from "@bfchain/license";
import { TRANSACTION_TYPES_BASE } from "@bfchain/core";
import { NodeJsCryptoHelper, NodeJsKeypairHelper } from "./coreHelper";
const licensePath = path.resolve(__dirname, "../genesisBlock");
if (!fs.existsSync(licensePath)) {
    fs.mkdirSync(licensePath, { recursive: true });
}
const secretPath = path.resolve(__dirname, "../../../secret");
if (!fs.existsSync(secretPath)) {
    fs.mkdirSync(secretPath, { recursive: true });
}

export class LicenseHelper {
    private licenseConfig: BFChainLicense.LicenseJSON = {
        companyName: "厦门本能管家科技有限公司",
        creditNum: "88888888",
        companyLocation: "禹州广场",
        licenseExpiredHeight: 10000000,
        maxPeerNum: 10000,
        maxTPS: 1000,
        transactionRange: [
            TRANSACTION_TYPES_BASE.SIGNATURE,
            TRANSACTION_TYPES_BASE.DELEGATE,
            TRANSACTION_TYPES_BASE.VOTE,
            TRANSACTION_TYPES_BASE.USERNAME,
            TRANSACTION_TYPES_BASE.ACCEPT_VOTE,
            TRANSACTION_TYPES_BASE.REJECT_VOTE,
            TRANSACTION_TYPES_BASE.DAPP,
            TRANSACTION_TYPES_BASE.DAPP_PURCHASING,
            TRANSACTION_TYPES_BASE.REGISTER_CHAIN,
            TRANSACTION_TYPES_BASE.MARK,
            TRANSACTION_TYPES_BASE.ISSUE_ASSET,
            TRANSACTION_TYPES_BASE.TRANSFER_ASSET,
            TRANSACTION_TYPES_BASE.DESTORY_ASSET,
            TRANSACTION_TYPES_BASE.GIFT_ASSET,
            TRANSACTION_TYPES_BASE.GRAB_ASSET,
            TRANSACTION_TYPES_BASE.TRUST_ASSET,
            TRANSACTION_TYPES_BASE.SIGN_FOR_ASSET,
            TRANSACTION_TYPES_BASE.EMIGRATE_ASSET,
            TRANSACTION_TYPES_BASE.IMMIGRATE_ASSET,
            TRANSACTION_TYPES_BASE.TO_EXCHANGE_ASSET,
            TRANSACTION_TYPES_BASE.BE_EXCHANGE_ASSET,
            TRANSACTION_TYPES_BASE.TO_EXCHANGE_SPECIAL_ASSET,
            TRANSACTION_TYPES_BASE.BE_EXCHANGE_SPECIAL_ASSET,
            TRANSACTION_TYPES_BASE.LOCATION_NAME,
            TRANSACTION_TYPES_BASE.SET_LNS_RECORD_VALUE,
            TRANSACTION_TYPES_BASE.SET_LNS_MANAGER,
            TRANSACTION_TYPES_BASE.CUSTOM,
        ],
        genesisBlockHash: "",
        genesisBlockMagic: "",
        publicKey: "",
        signature: "",
    };

    private licenseSecret: string;

    private assetType: string;
    private blockPerRound: number;
    private forgeInterval: number;

    private netType: string;

    constructor(options: BFChainGenesisBlock.LicenseConfigOptions, blockInfo: BFChainGenesisBlock.BlockInfoModel, netType: string) {
        const { companyName, creditNum, companyLocation, licenseExpiredHeight, maxPeerNum, maxTPS, transactionRange, licenseSecret } = options;

        companyName && (this.licenseConfig.companyName = companyName);
        creditNum && (this.licenseConfig.creditNum = creditNum);
        companyLocation && (this.licenseConfig.companyLocation = companyLocation);
        licenseExpiredHeight && (this.licenseConfig.licenseExpiredHeight = licenseExpiredHeight);
        maxPeerNum && (this.licenseConfig.maxPeerNum = maxPeerNum);
        maxTPS && (this.licenseConfig.maxTPS = maxTPS);
        transactionRange && (this.licenseConfig.transactionRange = transactionRange);

        if (!licenseSecret) {
            throw new Error("Config licenseSecret is required");
        }
        this.licenseSecret = licenseSecret;

        const { magic, assetType, blockPerRound, forgeInterval, signature } = blockInfo;
        if (!magic) {
            throw new Error("BlockInfo magic is required");
        }
        this.licenseConfig.genesisBlockMagic = magic;

        if (!assetType) {
            throw new Error("BlockInfo assetType is required");
        }
        this.assetType = assetType;

        if (!blockPerRound) {
            throw new Error("BlockInfo blockPerRound is required");
        }
        this.blockPerRound = blockPerRound;

        if (!forgeInterval) {
            throw new Error("BlockInfo forgeInterval is required");
        }
        this.forgeInterval = forgeInterval;

        if (!signature) {
            throw new Error("BlockInfo signature is required");
        }
        this.licenseConfig.genesisBlockHash = signature;

        if (!netType) {
            throw new Error("NetType is required");
        }
        this.netType = netType;
    }

    /**
     * 生成创世块证书
     *
     */
    async createLicense() {
        const keypair = await NodeJsKeypairHelper.create(
            await NodeJsCryptoHelper.sha256()
                .update(this.licenseSecret)
                .digest()
        );

        const keypairJson = {
            secret: this.licenseSecret,
            secretKey: keypair.secretKey.toString("hex"),
            publicKey: keypair.publicKey.toString("hex"),
        };

        console.log(`私钥为 ${keypairJson.secret}`);
        console.log(`公钥为 ${keypairJson.publicKey}`);

        const licenseCreater = new LicenseCreater(this.licenseConfig, keypair, NodeJsKeypairHelper);

        const licenseJson = licenseCreater.sign();
        console.log("创建新的证书完成");

        const { assetType, blockPerRound, forgeInterval, netType } = this;
        const licenseName = `${assetType}-license-${netType}-${blockPerRound}b-${forgeInterval}s.json`;
        fs.writeFileSync(`${licensePath}/${licenseName}`, JSON.stringify(licenseJson, null, 4));
        console.log(`写入新的证书完成, ${licenseName}`);

        const licenseSecretName = `${assetType}-licenseSecret-${netType}-${blockPerRound}b-${forgeInterval}s.json`;
        fs.writeFileSync(`${secretPath}/${licenseSecretName}`, JSON.stringify(keypairJson, null, 4));
        console.log(`写入公私钥信息完成, ${licenseSecretName}`);
    }
}
