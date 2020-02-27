import * as fs from "fs";
import {
    BFChainCore,
    LOCATION_NAME_OPERATION_TYPE,
    RECORD_OPERATION_TYPE,
    BlockBaseStatisticsHelper,
    TRANSACTION_ASSET_CHANGE_ACCOUNT_TYPE,
    TransactionInBlock,
    GenesisBlockFactory,
    GenesisBlock,
} from "@bfchain/core";
import { myUsername } from "./username";
import { myDelegate } from "./delegate";
import { myAcceptVote } from "./acceptVote";
import { myTransferAsset } from "./transferAsset";
import { myLocationName } from "./locationName";
import { mySetLnsRecordValue } from "./setLnsRecordValue";
import { TransactionBase } from "./_txbase";
import { BFChainSecret } from "@bfchain/secret";
import { QueneEventEmitter, Resolve } from "@bfchain/util";

type AccountModel = {
    address?: string;
    secret: string;
    publicKey?: string;
    secondSecret?: string;
    secondPublicKey?: string;
    username?: string;
};

type MyGenesisBlockArgv = {
    genesisSecret?: string;
    delegatesSecret?: string[];
    lang: string;
};

class MyGenesisBlock extends TransactionBase {
    private allAccount: {
        genesisAccount: AccountModel;
        delegates: AccountModel[];
    } = {
        genesisAccount: {
            secret: "",
        },
        delegates: [],
    };

    private genesisBlock!: GenesisBlock;

    private netType = "testnet";

    private accountAssetMap = new Map<string, any>();
    //#region 模拟账户表的变更
    private initAccountAsset(genesisAccount: AccountModel, bfchainCore: BFChainCore) {
        this.accountAssetMap.set(
            `${genesisAccount.address}_${bfchainCore.config.magic}_${bfchainCore.config.assetType}`,
            BigInt(bfchainCore.config.genesisBlock.remark.generateTotalAmount)
        );
    }

    private setAccountAsset(key: string, assetNumber: bigint) {
        const remainAsset = this.accountAssetMap.get(key);
        if (remainAsset) {
            this.accountAssetMap.set(key, remainAsset + assetNumber);
        } else {
            this.accountAssetMap.set(key, assetNumber);
        }
    }

    private getAccountAsset(key: string) {
        const assetNumber = this.accountAssetMap.get(key);
        return assetNumber ? assetNumber.toString() : "0";
    }
    //#endregion

    private async getUsernameTransaction(sender: AccountModel, bfchainCore: BFChainCore) {
        const createTrs = async (fee = "AUTO") => {
            return await myUsername.generateUsername(
                {
                    secret: sender.secret,
                    secondSecret: sender.secondSecret,
                    timestamp: 0,
                    fee: fee === "AUTO" ? "1" : fee,
                    applyBlockHeight: 1,
                    numberOfEffectiveBlocks: 1,
                    dappid: "",
                    lns: "",
                    sourceIP: "",
                    storage: {
                        key: "alias",
                        value: sender.username as string,
                    },
                },
                {
                    alias: sender.username as string,
                },
                {
                    round: 1,
                    equity: "0",
                    txCount: 0,
                },
                bfchainCore
            );
        };

        return await createTrs(bfchainCore.transactionHelper.calcTransactionFee(await createTrs(), bfchainCore.config.minTransactionFeePerByte));
    }

    private async getDelegateTransaction(sender: AccountModel, bfchainCore: BFChainCore) {
        const createTrs = async (fee = "AUTO") => {
            return await myDelegate.generateDelegate(
                {
                    secret: sender.secret,
                    secondSecret: sender.secondSecret,
                    timestamp: 0,
                    fee: fee === "AUTO" ? "1" : fee,
                    applyBlockHeight: 1,
                    numberOfEffectiveBlocks: 1,
                    dappid: "",
                    lns: "",
                    sourceIP: "",
                    storage: {
                        key: "username",
                        value: sender.username as string,
                    },
                },
                {
                    username: sender.username as string,
                },
                {
                    round: 1,
                    equity: "0",
                    txCount: 0,
                },
                bfchainCore
            );
        };

        return await createTrs(bfchainCore.transactionHelper.calcTransactionFee(await createTrs(), bfchainCore.config.minTransactionFeePerByte));
    }

    private async getAcceptVoteTransaction(sender: AccountModel, bfchainCore: BFChainCore) {
        const createTrs = async (fee = "AUTO") => {
            return await myAcceptVote.generateAcceptVote(
                {
                    secret: sender.secret,
                    secondSecret: sender.secondSecret,
                    timestamp: 0,
                    fee: fee === "AUTO" ? "1" : fee,
                    applyBlockHeight: 1,
                    numberOfEffectiveBlocks: 1,
                    dappid: "",
                    lns: "",
                    sourceIP: "",
                },
                {
                    round: 1,
                    equity: "0",
                    txCount: 0,
                },
                bfchainCore
            );
        };

        return await createTrs(bfchainCore.transactionHelper.calcTransactionFee(await createTrs(), bfchainCore.config.minTransactionFeePerByte));
    }

    private async getTransferAssetTransaction(sender: AccountModel, recipient: AccountModel, amount: string, bfchainCore: BFChainCore) {
        const createTrs = async (fee = "AUTO") => {
            return await myTransferAsset.generateTransferAsset(
                {
                    secret: sender.secret,
                    secondSecret: sender.secondSecret,
                    recipientId: recipient.address,
                    timestamp: 0,
                    fee: fee === "AUTO" ? "1" : fee,
                    applyBlockHeight: 1,
                    numberOfEffectiveBlocks: 1,
                    dappid: "",
                    lns: "",
                    sourceIP: "",
                    storage: {
                        key: "assetType",
                        value: bfchainCore.config.assetType,
                    },
                },
                {
                    sourceChainName: bfchainCore.config.chainName,
                    sourceChainMagic: bfchainCore.config.magic,
                    assetType: bfchainCore.config.assetType,
                    amount,
                },
                {
                    round: 1,
                    equity: "0",
                    txCount: 0,
                },
                bfchainCore
            );
        };

        return await createTrs(bfchainCore.transactionHelper.calcTransactionFee(await createTrs(), bfchainCore.config.minTransactionFeePerByte));
    }

    private async getLocationNameTransaction(sender: AccountModel, bfchainCore: BFChainCore) {
        const createTrs = async (fee = "AUTO") => {
            return await myLocationName.generateLocationName(
                {
                    secret: sender.secret,
                    secondSecret: sender.secondSecret,
                    timestamp: 0,
                    fee: fee === "AUTO" ? "1" : fee,
                    applyBlockHeight: 1,
                    numberOfEffectiveBlocks: 1,
                    dappid: "",
                    lns: "",
                    sourceIP: "",
                    storage: {
                        key: "name",
                        value: `bnqkl.${bfchainCore.config.chainName}`,
                    },
                },
                {
                    sourceChainName: bfchainCore.config.chainName,
                    sourceChainMagic: bfchainCore.config.magic,
                    name: `bnqkl.${bfchainCore.config.chainName}`,
                    operationType: LOCATION_NAME_OPERATION_TYPE.REGISTRATION,
                },
                {
                    round: 1,
                    equity: "0",
                    txCount: 0,
                },
                bfchainCore
            );
        };

        return await createTrs(bfchainCore.transactionHelper.calcTransactionFee(await createTrs(), bfchainCore.config.minTransactionFeePerByte));
    }

    private async getSetLnsRecordValueTransaction(sender: AccountModel, record: BFChainCore.LocationNameRecordJSON, bfchainCore: BFChainCore) {
        const createTrs = async (fee = "AUTO") => {
            return await mySetLnsRecordValue.generateSetLnsRecordValue(
                {
                    secret: sender.secret,
                    secondSecret: sender.secondSecret,
                    timestamp: 0,
                    fee: fee === "AUTO" ? "1" : fee,
                    applyBlockHeight: 1,
                    numberOfEffectiveBlocks: 1,
                    dappid: "",
                    lns: "",
                    sourceIP: "",
                    storage: {
                        key: "name",
                        value: `bnqkl.${bfchainCore.config.chainName}`,
                    },
                },
                {
                    sourceChainName: bfchainCore.config.chainName,
                    sourceChainMagic: bfchainCore.config.magic,
                    name: `bnqkl.${bfchainCore.config.chainName}`,
                    operationType: RECORD_OPERATION_TYPE.ADD,
                    addRecord: record,
                },
                {
                    round: 1,
                    equity: "0",
                    txCount: 0,
                },
                bfchainCore
            );
        };
        return await createTrs(bfchainCore.transactionHelper.calcTransactionFee(await createTrs(), bfchainCore.config.minTransactionFeePerByte));
    }

    async generateGenesisBlock(argv: MyGenesisBlockArgv, baseData: BFChainCore.GenesisBlockRemarkJSON, bfchainCore: BFChainCore) {
        baseData.bnid === "b" && (this.netType = "mainnet");
        const bfchainSecret = new BFChainSecret(bfchainCore.cryptoHelper.md5());
        let genesisSecret = argv.genesisSecret;
        let delegatesSecret = argv.delegatesSecret;
        if (!genesisSecret) {
            genesisSecret = bfchainSecret.generatePassphrase(argv.lang);
        }
        if (!delegatesSecret) {
            delegatesSecret = [];
        }
        const { address, publicKey, keypair } = this.getAccountBySecretAndSecondSecret(bfchainCore, genesisSecret);
        const genesisAccount = {
            secret: genesisSecret,
            address,
            publicKey,
        };
        this.initAccountAsset(genesisAccount, bfchainCore);
        this.allAccount.genesisAccount = genesisAccount;
        const txs: BFChainCore.Transaction<any>[] = [];
        txs.push(await this.getLocationNameTransaction(genesisAccount, bfchainCore));
        const nextRoundDelegates: BFChainCore.NextRoundDelegateJSON[] = [];
        const totalDelegates = bfchainCore.config.genesisBlock.remark.delegates;
        const tempSecret = delegatesSecret.slice(0, totalDelegates);
        if (tempSecret.length < totalDelegates) {
            do {
                if (tempSecret.length === totalDelegates) {
                    break;
                }
                tempSecret[tempSecret.length] = bfchainSecret.generatePassphrase(argv.lang);
            } while (true);
        }

        let index = 0;
        for (const secret of tempSecret) {
            const address = bfchainCore.accountBaseHelper.getAddressFromSecret(secret);
            if (nextRoundDelegates.length < baseData.blockPerRound) {
                nextRoundDelegates[nextRoundDelegates.length] = {
                    address,
                    equity: "0",
                };
            }
            const publicKey = bfchainCore.accountBaseHelper.getPublicKeyStringFromSecret(secret);
            const delegate: AccountModel = {
                secret,
                address,
                publicKey,
                username: `${baseData.chainName}${index + 1}`,
            };
            const d1 = Date.now();
            this.allAccount["delegates"].push(delegate);
            const trsList = [
                await this.getUsernameTransaction(delegate, bfchainCore),
                await this.getDelegateTransaction(delegate, bfchainCore),
                await this.getAcceptVoteTransaction(delegate, bfchainCore),
            ];
            const totalFee = trsList.reduce((acc_fee, trs) => (BigInt(acc_fee) + BigInt(trs.fee)).toString(), "0");
            if (totalFee !== "0") {
                txs.push(await this.getTransferAssetTransaction(genesisAccount, delegate, totalFee, bfchainCore));
            }
            txs.push(...trsList);
            const d2 = Date.now();
            console.debug(`生成第 ${index} 批交易 总交易数量 ${txs.length} 花费 ${d2 - d1} 毫秒`);
            index++;
        }
        baseData.nextRoundDelegates = nextRoundDelegates;
        let count = 0;
        const transactionInBlock: BFChainCore.TransactionInBlock[] = [];
        const height = 1;
        const eventEmitter = new QueneEventEmitter() as BFChainCore.ApplyTransactionEventEmitter<{}>;
        eventEmitter.on("verifyTransactionProfOfWork", ({ transaction, count }) => {
            return bfchainCore.transactionHelper.checkTransactionProfOfWork(transaction.signatureBuffer, count, "0");
        });
        const statistics = Resolve(BlockBaseStatisticsHelper, bfchainCore.moduleMap);
        const statisticsInfo = statistics.forceGetStatisticsInfoByBlock(height, "generateGenesisBlock");
        statistics.bindApplyTransactionEventEmiter(eventEmitter, statisticsInfo);
        for (let i = 0; i < txs.length; i++) {
            const { senderId, recipientId, type, fee, fromMagic } = txs[i];
            const assetType = bfchainCore.config.assetType;
            let amount = "0";
            if (type === bfchainCore.transactionHelper.TRANSFER_ASSET) {
                amount = txs[i].asset.transferAsset.amount;
            }
            const chainAssetInfo = bfchainCore.chainAssetInfoHelper.getAssetInfo(fromMagic, assetType);
            statisticsInfo.initAssetStatistic(chainAssetInfo, count);
            const assetChanges: any[] = [];
            const key = `${senderId}_${fromMagic}_${assetType}`;
            const totalSpend = BigInt("-" + amount) + BigInt("-" + fee);
            this.setAccountAsset(key, totalSpend);
            assetChanges[assetChanges.length] = {
                accountType: TRANSACTION_ASSET_CHANGE_ACCOUNT_TYPE.SENDER,
                magic: fromMagic,
                assetType,
                assetNumber: this.getAccountAsset(key),
            };
            if (recipientId) {
                const rkey = `${recipientId}_${fromMagic}_${assetType}`;
                this.setAccountAsset(rkey, BigInt(amount));
                assetChanges[assetChanges.length] = {
                    accountType: TRANSACTION_ASSET_CHANGE_ACCOUNT_TYPE.RECIPIENT,
                    magic: fromMagic,
                    assetType,
                    assetNumber: this.getAccountAsset(rkey),
                };
            }
            const transactionAssetChanges: BFChainCore.TransactionAssetChangeJSON[] = [];
            for (const assetChange of assetChanges) {
                const { accountType, assetNumber } = assetChange;
                const asset = statisticsInfo.getAssetStatistic(chainAssetInfo);
                if (!asset) {
                    throw new Error("Statistic asset lose");
                }
                transactionAssetChanges[transactionAssetChanges.length] = {
                    accountType,
                    assetTypes: asset.index,
                    assetBalance: assetNumber,
                };
            }

            const trsWithIndex = TransactionInBlock.fromObject({
                index: i,
                height: 1,
                transactionAssetChanges,
            });
            trsWithIndex.transaction = txs[i];
            transactionInBlock[transactionInBlock.length] = trsWithIndex;
        }
        this.genesisBlock = await bfchainCore.block.generateBlock(
            GenesisBlockFactory,
            {
                version: 1,
                height: 1,
                timestamp: 0,
                generatorPublicKey: genesisAccount.publicKey,
                previousBlockSignature: "",
            },
            baseData,
            (async function* jj() {
                for (const item of transactionInBlock) {
                    yield item;
                }
            })(),
            keypair,
            eventEmitter as any
        );
        statisticsInfo.unref("generateGenesisBlock");
        return { genesisBlock: this.genesisBlock, allAccount: this.allAccount };
    }

    getGenesisBlock() {
        if (!this.genesisBlock) {
            throw new Error("Please generate genesisBlock as first");
        }
        return this.genesisBlock.toJSON();
    }

    getAllAccount() {
        if (!this.genesisBlock) {
            throw new Error("Please generate genesisBlock as first");
        }
        return this.allAccount;
    }

    saveGenesisBlock(fileRootPath: string) {
        const { remark } = this.genesisBlock;
        const realPath = `${fileRootPath}/${remark.assetType.toLowerCase()}-genesisBlock-${this.netType}-${remark.blockPerRound}b-${
            remark.forgeInterval
        }s.json`;
        console.debug(`begin to write genesis block ${realPath}`);
        fs.writeFileSync(realPath, JSON.stringify(this.genesisBlock.toJSON(), null, 4));
        console.debug(`write genesis block success`);
    }

    saveAllAccounts(fileRootPath: string) {
        const { remark } = this.genesisBlock;
        const realPath = `${fileRootPath}/${remark.assetType.toLowerCase()}-allAccount-${this.netType}-${remark.blockPerRound}b-${remark.forgeInterval}s.json`;
        console.debug(`begin to write all accounts ${realPath}`);
        fs.writeFileSync(realPath, JSON.stringify(this.allAccount, null, 4));
        console.debug(`write all account success`);
    }

    // createLicense(
    //     licenseJson: BFChainLicense.LicenseJSON,
    //     licenseSecret: string,
    //     genesisBlock: GenesisBlock | BFChainCore.BlockJSON<BFChainCore.GenesisBlockRemarkJSON>,
    //     bfchainCore: BFChainCore
    // ) {
    //     const keypair = bfchainCore.accountBaseHelper.createSecretKeypair(licenseSecret);
    //     licenseJson.genesisBlockHash = genesisBlock.signature;
    //     licenseJson.genesisBlockMagic = genesisBlock.magic;
    //     const license = new LicenseCreater(licenseJson, keypair, bfchainCore.keypairHelper).sign();
    //     return JSON.stringify(license);
    // }

    // saveLicense(licenseJson: BFChainLicense.LicenseJSON, licenseSecret: string, fileRootPath: string, bfchainCore: BFChainCore) {
    //     const realPath = `${fileRootPath}/license.json`;
    //     console.debug(`begin to write license ${realPath}`);
    //     const license = this.createLicense(licenseJson, licenseSecret, this.genesisBlock, bfchainCore);
    //     fs.writeFileSync(realPath, license);
    //     console.debug("write license success");
    // }
}

export const myGenesisBlock = new MyGenesisBlock();
