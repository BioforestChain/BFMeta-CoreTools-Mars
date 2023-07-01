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
        /**权益所属轮次 */
        round: number;
        /**权益剩余值 */
        equity: bigint;
        /**权益初始值 */
        fixedEquity: bigint;
      }

      interface VoteInfoModel {
        /**权益所属轮次 */
        round: number;
        /**获得的权益数量 */
        vote: bigint;
      }

      interface RoundInfoModel {
        /**所属轮次 */
        round: number;
        /**轮末持有的权益量 */
        assetNumber: bigint;
        /**轮末的事件量 */
        txCount: number;
      }

      interface AccountInfoModel {
        /**账户地址 */
        address: string;
        /**账户公钥 */
        publicKey?: string;
        /**账户安全公钥 */
        secondPublicKey?: string;
        /**账户别名 */
        username?: string;
        /**账户状态：0 为正常 1 为冻结状态 */
        accountStatus: number;
        /**是否为受托人：false 为普通账户 true 为受托人 */
        isDelegate: boolean;
        /**是否接收投票：false 为不接收 true 为接收投票 */
        isAcceptVote: boolean;
        /**已锻造区块数 */
        producedblocks: number;
        /**掉块数量，被选为受托人并且到达锻造区块的时间却因为各种原因没有锻造出相应的区块的次数 */
        missedblocks: number;
        /**获得的权益信息 */
        voteInfo: VoteInfoModel;
        /**参与治理投票的权益信息 */
        equityInfo: EquityInfoModel;
        /**上一轮轮末的权益量和事件量信息，倒数第一轮的轮次信息，若当前为 600 ，则当前为第11轮，这个值指的则是第10轮 */
        lastRoundInfo: RoundInfoModel;
        /**账户变动区块高度 */
        height: number;
        /**账户在线率 */
        productivity?: number;
      }

      interface OrdinaryAccountsInfoModel {
        [address: string]: AccountInfoModel;
      }

      type DelegateAccountsInfoModel = AccountInfoModel[];

      interface AccountAssetSubModel {
        /**权益所属链网络标识符 */
        sourceChainMagic: string;
        /**权益名 */
        assetType: string;
        /**权益所属主链名称 */
        sourceChainName?: string;
        /**权益数量 */
        assetNumber: bigint;
        /**上上轮轮末的权益量和事件量 */
        penultimateRoundInfo?: RoundInfoModel;
        /**上一轮轮末的权益量和事件量 */
        lastRoundInfo?: RoundInfoModel;
      }

      interface AssetsModel {
        /**某条链的权益信息 */
        [sourceChainMagic: string]: {
          /**某种权益信息 */
          [assetType: string]: AccountAssetSubModel;
        };
      }

      interface AccountAssetsModel {
        /**账户地址 */
        address: string;
        /**账户公钥 */
        publicKey?: string;
        /**账户权益 */
        assets: AssetsModel;
        /**累计花费的手续费 */
        paidFee: bigint;
        /**累计投票收益 */
        votingRewards: bigint;
        /**累计打块收益 */
        forgingRewards: bigint;
        /**账户变动区块高度 */
        height: number;
      }

      interface AccountsAssetsModel {
        [address: string]: AccountAssetsModel;
      }

      interface FrozenAssetInfoModel {
        /**冻结的权益所属网络标识符 */
        sourceChainMagic: string;
        /**冻结的权益类型 */
        assetType: string;
        /**冻结的权益数量 */
        amount: bigint;
      }

      interface FrozenAssetBaseModel extends FrozenAssetInfoModel {
        /**冻结的权益所属账户地址 */
        address: string;
        /**冻结权益的事件签名 */
        transactionSignature: string;
        /**开始冻结的区块高度 */
        minEffectiveHeight: number;
        /**解除冻结的区块高度 */
        maxEffectiveHeight: number;
        /**剩余的可被解冻次数 */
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
              /**添加高度 */
              addedHeight: number;
              /**解除冻结的区块高度 */
              maxEffectiveHeight: number;
            };
          };
        };
      }
    }

    namespace Assets {
      /**asset */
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

      /**dapp */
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

      /**域名 */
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

      /**Currency */
      interface MemCurrencyModel {
        [name: string]: number;
      }

      /**magic */
      interface MemMagicModel {
        [magic: string]: number;
      }

      /**username */
      interface MemUsernameModel {
        [username: string]: number;
      }

      /**chain */
      interface MemChainModel {
        genesisBlock: BFChainCore.RegisterChainBlockInfoJSON;
        height: number;
      }
      interface MemChainIndexesModel {
        [magic: string]: MemChainModel;
      }

      /**vote */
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

      /**entity factory */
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

      /**entity */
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

      /**migrateCertificate */
      interface MemMigrateCertificateModel {
        [migrateCertificateId: string]: {
          height: number;
          migrateId: string;
        };
      }

      /**certificate */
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
