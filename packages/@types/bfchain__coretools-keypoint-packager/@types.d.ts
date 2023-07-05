declare namespace BFChainCoreTools {
    namespace KeypointPackager {
        interface Logger {
            debug: (message: any, data?: any) => void;
        }
        interface SaveCheckpointOptions {
            dirName: string;
            lastDirName: string;
            height: number;
            alreadyClearMemory: boolean;
        }
        interface RestoreCheckPointOptions {
            dirName: string;
            inactiveDirName?: string;
            lastBlockHeight: number;
        }
        type DeepPartial<T> = {
            [P in keyof T]?: DeepPartial<T[P]>;
        };
        type ACCOUNT_MEMORY_STORAGE_KEYS = import("./constants").ACCOUNT_MEMORY_STORAGE_KEYS;
        type ASSET_MEMORY_STORAGE_KEYS = import("./constants").ASSET_MEMORY_STORAGE_KEYS;
        type TICK_MEMORY_STORAGE_KEYS = import("./constants").TICK_MEMORY_STORAGE_KEYS;
        namespace Accounts {
            interface EquityInfoModel {
                round: number;
                equity: bigint;
                fixedEquity: bigint;
            }
            interface VoteInfoModel {
                round: number;
                vote: bigint;
            }
            interface RoundInfoModel {
                round: number;
                assetNumber: bigint;
                txCount: number;
            }
            interface AccountInfoModel {
                address: string;
                publicKey?: string;
                secondPublicKey?: string;
                username?: string;
                accountStatus: number;
                isDelegate: boolean;
                isAcceptVote: boolean;
                producedblocks: number;
                missedblocks: number;
                voteInfo: VoteInfoModel;
                equityInfo: EquityInfoModel;
                lastRoundInfo: RoundInfoModel;
                height: number;
                productivity?: number;
            }
            interface OrdinaryAccountsInfoModel {
                [address: string]: AccountInfoModel;
            }
            type DelegateAccountsInfoModel = AccountInfoModel[];
            interface AccountAssetSubModel {
                sourceChainMagic: string;
                assetType: string;
                sourceChainName?: string;
                assetNumber: bigint;
                penultimateRoundInfo?: RoundInfoModel;
                lastRoundInfo?: RoundInfoModel;
            }
            interface AssetsModel {
                [sourceChainMagic: string]: {
                    [assetType: string]: AccountAssetSubModel;
                };
            }
            interface AccountAssetsModel {
                address: string;
                publicKey?: string;
                assets: AssetsModel;
                paidFee: bigint;
                votingRewards: bigint;
                forgingRewards: bigint;
                height: number;
            }
            interface AccountsAssetsModel {
                [address: string]: AccountAssetsModel;
            }
            interface FrozenAssetInfoModel {
                sourceChainMagic: string;
                assetType: string;
                amount: bigint;
            }
            interface FrozenAssetBaseModel extends FrozenAssetInfoModel {
                address: string;
                transactionSignature: string;
                minEffectiveHeight: number;
                maxEffectiveHeight: number;
                remainUnfrozenTimes?: number;
            }
            interface FrozenAssetModel extends FrozenAssetBaseModel {
                height: number;
                addedHeight: number;
            }
            interface AssetTypeFrozenAssetModel {
                [assetType: string]: FrozenAssetModel;
            }
            interface TransactionFrozenAssetModel {
                [transactionSignature: string]: AssetTypeFrozenAssetModel;
            }
            interface AccountFrozenAssetsModel {
                [address: string]: TransactionFrozenAssetModel;
            }
            interface AccountsFrozenAssetsModel {
                limited: AccountFrozenAssetsModel;
                unlimited: AccountFrozenAssetsModel;
            }
            interface DeletedFrozenAssetsModel {
                [address: string]: {
                    [transactionSignature: string]: {
                        [assetType: string]: {
                            addedHeight: number;
                            maxEffectiveHeight: number;
                        };
                    };
                };
            }
        }
        namespace Assets {
            interface MemAssetsModel {
                applyAddress: string;
                genesisAddress: string;
                sourceChainName: string;
                sourceChainMagic: string;
                assetType: string;
                issuedAssetPrealnum: bigint;
                remainAssetPrealnum: bigint;
                frozenMainAssetPrealnum: bigint;
                height: number;
            }
            interface MemAssetsIndexesModel {
                [sourceChainMagic: string]: {
                    [assetType: string]: MemAssetsModel;
                };
            }
            interface MemDappModel {
                dappid: string;
                possessorAddress: string;
                sourceChainName: string;
                sourceChainMagic: string;
                type: number;
                height: number;
                status: number;
                maxFrozenBlockHeight: number;
                purchaseAsset?: string;
                frozenId: string;
            }
            interface MemDappsIndexesModel {
                [sourceChainMagic: string]: {
                    [dappid: string]: MemDappModel;
                };
            }
            interface MemLocationNameRecordModel {
                [recordType: string]: {
                    [recordValue: string]: boolean;
                };
            }
            interface MemLocationNameModel {
                name: string;
                sourceChainName: string;
                sourceChainMagic: string;
                possessorAddress: string;
                manager: string;
                records: MemLocationNameRecordModel;
                type: string;
                level: number;
                height: number;
                status: number;
                maxFrozenBlockHeight: number;
                isDelete?: boolean;
                frozenId: string;
            }
            interface MemLocationNameIndexesModel {
                [sourceChainMagic: string]: {
                    [level: string]: {
                        [name: string]: MemLocationNameModel;
                    };
                };
            }
            interface MemDisableLocationNameModel {
                [name: string]: number;
            }
            interface MemCurrencyModel {
                [name: string]: number;
            }
            interface MemMagicModel {
                [magic: string]: number;
            }
            interface MemUsernameModel {
                [username: string]: number;
            }
            interface MemChainModel {
                genesisBlock: BFChainCore.RegisterChainBlockInfoJSON;
                height: number;
            }
            interface MemChainIndexesModel {
                [magic: string]: MemChainModel;
            }
            interface MemVoteModel {
                [dappid: string]: number;
            }
            interface MemVotesIndexesModel {
                [round: number]: {
                    [address: string]: {
                        [delegateAddress: string]: MemVoteModel;
                    };
                };
            }
            interface MemEntityFactoryModel {
                applyAddress: string;
                possessorAddress: string;
                sourceChainName: string;
                sourceChainMagic: string;
                factoryId: string;
                entityPrealnum: bigint;
                remainEntityPrealnum: bigint;
                destroyedEntityPrealnum: bigint;
                entityFrozenAssetPrealnum: string;
                frozenMainAssetPrealnum: string;
                purchaseAssetPrealnum: string;
                status: BFChainCore.ASSET_STATUS;
                maxFrozenBlockHeight: number;
                height: number;
            }
            interface MemEntityFactoryIndexesModel {
                [magic: string]: {
                    [factoryId: string]: MemEntityFactoryModel;
                };
            }
            interface MemEntityModel {
                issueId: string;
                applyAddress: string;
                possessorAddress: string;
                sourceChainName: string;
                sourceChainMagic: string;
                factoryId: string;
                entityId: string;
                taxAssetPrealnum: string;
                entityFrozenAssetPrealnum: string;
                status: BFChainCore.ASSET_STATUS;
                maxFrozenBlockHeight: number;
                height: number;
                addedHeight: number;
                frozenId: string;
            }
            interface MemEntityIndexesModel {
                [magic: string]: {
                    [factoryId: string]: {
                        [entityId: string]: MemEntityModel;
                    };
                };
            }
            interface DeletedEntitiesModel {
                [magic: string]: {
                    [factoryId: string]: {
                        [entityId: string]: {
                            [address: string]: number;
                        };
                    };
                };
            }
            interface MemMigrateCertificateModel {
                [migrateCertificateId: string]: {
                    height: number;
                    migrateId: string;
                };
            }
            interface MemCertificateModel {
                issueId: string;
                applyAddress: string;
                possessorAddress: string;
                sourceChainName: string;
                sourceChainMagic: string;
                certificateId: string;
                type: BFChainCore.CERTIFICATE_TYPE;
                height: number;
                status: number;
                maxFrozenBlockHeight: number;
                frozenId: string;
                isDelete?: boolean;
            }
            interface MemCertificateIndexesModel {
                [sourceChainMagic: string]: {
                    [certificateId: string]: MemCertificateModel;
                };
            }
        }
        namespace Ticks {
            interface RoundDelegatesModel {
                [round: number]: string[];
            }
            interface BalanceAndTxRateModel {
                [round: number]: bigint;
            }
            interface VoteRecordModel {
                [address: string]: bigint;
            }
            interface VoteRecordsModel {
                [address: string]: VoteRecordModel;
            }
            interface DelegateVotersModel {
                [delegate: string]: {
                    equity: bigint;
                    address: string;
                }[];
            }
            interface DelegatesVotersModel {
                [height: number]: DelegateVotersModel;
            }
            interface VoteDappTrsTypeModel {
                [type: string]: boolean;
            }
            interface VoteDappModel {
                [dappid: string]: VoteDappTrsTypeModel;
            }
            interface VoteAccountsModel {
                [address: string]: {
                    beginBalance: bigint;
                    count: number;
                    equity?: bigint;
                    dapp: VoteDappModel;
                    height?: number;
                };
            }
        }
    }
}
