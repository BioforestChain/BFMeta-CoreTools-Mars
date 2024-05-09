import { Injectable, Inject, Resolve, ModuleStroge } from "@bfchain/util";
import { RANGE_TYPE, TransactionHelper } from "@bfchain/core";
import {
  DATABASE_READER_INJECT_ARGS,
  TRANSACTIONINBLOCKKEYS,
  TRANSACTIONKEYS,
  TRANSACTIONASSETCHANGEKEY,
  TRANSACTIONASSETRESTNUMKEY,
} from "./constants";

@Injectable()
export class DatabaseReader {
  constructor(
    @Inject(DATABASE_READER_INJECT_ARGS.magic)
    private __magic: string,
    @Inject(DATABASE_READER_INJECT_ARGS.transactionHelper)
    private __transactionHelper: TransactionHelper,
  ) {}

  getAddresses(
    transaction: BFChainCore.Transaction | BFChainCore.TransactionJSON,
    addressSet: Set<string>,
  ) {
    addressSet.add(transaction.senderId);
    if (transaction.recipientId) {
      addressSet.add(transaction.recipientId);
    }
    // if (transaction.rangeType === RANGE_TYPE.MULTI_ADDRESS) {
    //     const range = transaction.range;
    //     for (const item of range) {
    //         set.add(item);
    //     }
    // }
    const transactionHelper = this.__transactionHelper;
    switch (transaction.type) {
      case transactionHelper.TRUST_ASSET: {
        const trustees = (transaction as BFChainCore.Transaction<BFChainCore.TrustAssetAssetJSON>)
          .asset.trustAsset.trustees;
        for (const trustee of trustees) {
          addressSet.add(trustee);
        }
        break;
      }
      case transactionHelper.INCREASE_ASSET: {
        addressSet.add(
          (transaction as BFChainCore.Transaction<BFChainCore.IncreaseAssetAssetJSON>).asset
            .increaseAsset.applyAddress,
        );
        break;
      }
      case transactionHelper.SIGN_FOR_ASSET: {
        const { trustSenderId, trustAsset } = (
          transaction as BFChainCore.Transaction<BFChainCore.SignForAssetAssetJSON>
        ).asset.signForAsset;
        const trustees = trustAsset.trustees;
        for (const trustee of trustees) {
          addressSet.add(trustee);
        }
        addressSet.add(trustSenderId);
        break;
      }
      case transactionHelper.ISSUE_ENTITY: {
        const { issueEntity } = (
          transaction as BFChainCore.Transaction<BFChainCore.IssueEntityAssetJSON>
        ).asset;
        addressSet.add(issueEntity.entityFactoryPossessor);
        if (issueEntity.taxAssetRecipientId) {
          addressSet.add(issueEntity.taxAssetRecipientId);
        }
        break;
      }
      case transactionHelper.ISSUE_ENTITY_MULTI: {
        const { issueEntityMulti } = (
          transaction as BFChainCore.Transaction<BFChainCore.IssueEntityMultiAssetJSON>
        ).asset;
        addressSet.add(issueEntityMulti.entityFactoryPossessor);
        const { entityStructList } = issueEntityMulti;
        for (const entityStruct of entityStructList) {
          if (entityStruct.taxAssetRecipientId) {
            addressSet.add(entityStruct.taxAssetRecipientId);
          }
        }
        break;
      }
      case transactionHelper.DESTROY_ENTITY:
        const { entityFactoryApplicant, entityFactoryPossessor } = (
          transaction as BFChainCore.Transaction<BFChainCore.DestroyEntityAssetJSON>
        ).asset.destroyEntity;
        addressSet.add(entityFactoryApplicant);
        addressSet.add(entityFactoryPossessor);
        break;
      case transactionHelper.TRANSFER_ANY: {
        const { taxInformation } = (
          transaction as BFChainCore.Transaction<BFChainCore.TransferAnyAssetJSON>
        ).asset.transferAny;
        if (taxInformation) {
          addressSet.add(taxInformation.taxCollector);
        }
        break;
      }
      case transactionHelper.GRAB_ANY: {
        const { taxInformation } = (
          transaction as BFChainCore.Transaction<BFChainCore.GrabAnyAssetJSON>
        ).asset.grabAny.giftAny;
        if (taxInformation) {
          addressSet.add(taxInformation.taxCollector);
        }
        break;
      }
      case transactionHelper.BE_EXCHANGE_ANY: {
        const { taxInformation, exchangeAny } = (
          transaction as BFChainCore.Transaction<BFChainCore.BeExchangeAnyAssetJSON>
        ).asset.beExchangeAny;
        if (taxInformation) {
          addressSet.add(taxInformation.taxCollector);
        }
        if (exchangeAny.taxInformation) {
          addressSet.add(exchangeAny.taxInformation.taxCollector);
        }
        break;
      }
      case transactionHelper.BE_EXCHANGE_ANY_MULTI: {
        const { toExchangeAssets, beExchangeAsset } = (
          transaction as BFChainCore.Transaction<BFChainCore.BeExchangeAnyMultiAssetJSON>
        ).asset.beExchangeAnyMulti;
        for (const { taxInformation } of toExchangeAssets) {
          if (taxInformation) {
            addressSet.add(taxInformation.taxCollector);
          }
        }
        if (beExchangeAsset.taxInformation) {
          addressSet.add(beExchangeAsset.taxInformation.taxCollector);
        }
        break;
      }
      case transactionHelper.BE_EXCHANGE_ANY_MULTI_ALL: {
        const { toExchangeAssets, beExchangeAssets } = (
          transaction as BFChainCore.Transaction<BFChainCore.BeExchangeAnyMultiAllAssetJSON>
        ).asset.beExchangeAnyMultiAll;
        for (const { taxInformation } of toExchangeAssets) {
          if (taxInformation) {
            addressSet.add(taxInformation.taxCollector);
          }
        }
        for (const { taxInformation } of beExchangeAssets) {
          if (taxInformation) {
            addressSet.add(taxInformation.taxCollector);
          }
        }
        break;
      }
      case transactionHelper.MULTIPLE: {
        const { transactions } = (
          transaction as BFChainCore.Transaction<BFChainCore.MultipleAssetJSON>
        ).asset.multiple;
        for (const subTransaction of transactions) {
          this.getAddresses(subTransaction, addressSet);
        }
        break;
      }
      default:
        break;
    }
  }

  compressionTransaction(transaction: BFChainCore.Transaction) {
    const magic = this.__magic;
    const compressedTr: BFChainCoreTools.DatabaseReader.CompressedTransactionInsertModel = {
      [TRANSACTIONKEYS.version]: transaction.version,
      [TRANSACTIONKEYS.type]: transaction.type,
      [TRANSACTIONKEYS.timestamp]: transaction.timestamp,
      [TRANSACTIONKEYS.senderId]: transaction.senderId,
      [TRANSACTIONKEYS.senderPublicKey]: transaction.senderPublicKey,
      [TRANSACTIONKEYS.fee]: transaction.fee,
      [TRANSACTIONKEYS.signature]: transaction.signature,
      [TRANSACTIONKEYS.applyBlockHeight]: transaction.applyBlockHeight,
      [TRANSACTIONKEYS.effectiveBlockHeight]: transaction.effectiveBlockHeight,
      [TRANSACTIONKEYS.asset]: transaction.asset.toJSON(),
    };
    transaction.senderSecondPublicKey &&
      (compressedTr[TRANSACTIONKEYS.senderSecondPublicKey] = transaction.senderSecondPublicKey);
    transaction.recipientId &&
      (compressedTr[TRANSACTIONKEYS.recipientId] = transaction.recipientId);
    if (transaction.rangeType !== RANGE_TYPE.EMPTY) {
      transaction.rangeType && (compressedTr[TRANSACTIONKEYS.rangeType] = transaction.rangeType);
      transaction.range && (compressedTr[TRANSACTIONKEYS.range] = transaction.range);
    }
    transaction.signSignature &&
      (compressedTr[TRANSACTIONKEYS.signSignature] = transaction.signSignature);
    transaction.fromMagic !== magic &&
      (compressedTr[TRANSACTIONKEYS.fromMagic] = transaction.fromMagic);
    transaction.toMagic !== magic && (compressedTr[TRANSACTIONKEYS.toMagic] = transaction.toMagic);
    transaction.dappid && (compressedTr[TRANSACTIONKEYS.dappid] = transaction.dappid);
    transaction.lns && (compressedTr[TRANSACTIONKEYS.lns] = transaction.lns);
    transaction.sourceIP && (compressedTr[TRANSACTIONKEYS.sourceIP] = transaction.sourceIP);
    transaction.remark && (compressedTr[TRANSACTIONKEYS.remark] = transaction.remark);
    transaction.storageKey && (compressedTr[TRANSACTIONKEYS.storageKey] = transaction.storageKey);
    transaction.storageValue &&
      (compressedTr[TRANSACTIONKEYS.storageValue] = transaction.storageValue);
    return compressedTr;
  }
  compressionTransactionInBlock(trsInBlock: BFChainCore.TransactionInBlock) {
    const { tIndex, transaction, assetPrealnum } = trsInBlock;
    const compressedTr = this.compressionTransaction(transaction);
    const addressSet = new Set<string>();
    this.getAddresses(trsInBlock.transaction, addressSet);
    const compressedTrsInBlock: BFChainCoreTools.DatabaseReader.CompressedTransactionInBlockInsertModel =
      {
        [TRANSACTIONINBLOCKKEYS.height]: trsInBlock.height,
        [TRANSACTIONINBLOCKKEYS.tIndex]: tIndex,
        [TRANSACTIONINBLOCKKEYS.signature]: trsInBlock.signature,
        [TRANSACTIONINBLOCKKEYS.transaction]: compressedTr,
        [TRANSACTIONINBLOCKKEYS.addresses]: [...addressSet],
        [TRANSACTIONINBLOCKKEYS.parentId]: "",
        [TRANSACTIONINBLOCKKEYS.children]: [],
      };
    assetPrealnum &&
      (compressedTrsInBlock[TRANSACTIONINBLOCKKEYS.assetRestNum] = {
        [TRANSACTIONASSETRESTNUMKEY.remainAssetNum]: assetPrealnum.remainAssetPrealnum,
        [TRANSACTIONASSETRESTNUMKEY.frozenMainAssetNum]: assetPrealnum.frozenMainAssetPrealnum,
      });
    trsInBlock.signSignature &&
      (compressedTrsInBlock[TRANSACTIONINBLOCKKEYS.signSignature] = trsInBlock.signSignature);
    return compressedTrsInBlock;
  }

  decompressionTransaction<T extends BFChainCore.TransactionJSON>(
    compressedTr: BFChainCoreTools.DatabaseReader.CompressedTransactionInsertModel,
  ) {
    const magic = this.__magic;
    const completeTr: BFChainCore.TransactionJSON = {
      version: compressedTr.v,
      type: compressedTr.t,
      senderId: compressedTr.s,
      senderPublicKey: compressedTr.s_p,
      fee: compressedTr.f,
      timestamp: compressedTr.ts,
      applyBlockHeight: compressedTr.aph,
      effectiveBlockHeight: compressedTr.ebh,
      signature: compressedTr.sign,
      asset: compressedTr.a,
      rangeType: RANGE_TYPE.EMPTY,
      range: [],
      fromMagic: magic,
      toMagic: magic,
      remark: {},
    };
    compressedTr.s_s_p && (completeTr.senderSecondPublicKey = compressedTr.s_s_p);
    compressedTr.r && (completeTr.recipientId = compressedTr.r);
    if (compressedTr.rgT && compressedTr.rg) {
      completeTr.rangeType = compressedTr.rgT;
      completeTr.range = compressedTr.rg;
    }
    compressedTr.ssign && (completeTr.signSignature = compressedTr.ssign);
    compressedTr.f_m && (completeTr.fromMagic = compressedTr.f_m);
    compressedTr.t_m && (completeTr.toMagic = compressedTr.t_m);
    compressedTr.dapp && (completeTr.dappid = compressedTr.dapp);
    compressedTr.lns && (completeTr.lns = compressedTr.lns);
    compressedTr.sip && (completeTr.sourceIP = compressedTr.sip);
    compressedTr.rmk && (completeTr.remark = compressedTr.rmk);
    if (compressedTr.s_k && compressedTr.s_v) {
      completeTr.storageKey = compressedTr.s_k;
      completeTr.storageValue = compressedTr.s_v;
    }
    return completeTr as T;
  }

  decompressionTransactionInBlock<T extends BFChainCore.TransactionJSON>(
    ctrsInBlock: BFChainCoreTools.DatabaseReader.DocumentDefinition<BFChainCoreTools.DatabaseReader.CompressedTransactionInBlockMongoModel>,
  ) {
    const { tr, a_r_n } = ctrsInBlock;
    const completeTr = tr ? this.decompressionTransaction<T>(tr) : ({} as T);
    const trsInBlockJson: BFChainCore.TransactionInBlockJSON<T> = {
      tIndex: ctrsInBlock.tI,
      height: ctrsInBlock.h,
      signature: ctrsInBlock.sign,
      transaction: completeTr,
    };
    ctrsInBlock.ssign && (trsInBlockJson.signSignature = ctrsInBlock.ssign);
    a_r_n &&
      (trsInBlockJson.assetPrealnum = {
        remainAssetPrealnum: a_r_n.ran,
        frozenMainAssetPrealnum: a_r_n.fman,
      });
    return trsInBlockJson;
  }

  compressionTransactionJson(transaction: BFChainCore.TransactionJSON) {
    const magic = this.__magic;
    const compressedTr: BFChainCoreTools.DatabaseReader.CompressedTransactionInsertModel = {
      [TRANSACTIONKEYS.version]: transaction.version,
      [TRANSACTIONKEYS.type]: transaction.type,
      [TRANSACTIONKEYS.timestamp]: transaction.timestamp,
      [TRANSACTIONKEYS.senderId]: transaction.senderId,
      [TRANSACTIONKEYS.senderPublicKey]: transaction.senderPublicKey,
      [TRANSACTIONKEYS.fee]: transaction.fee,
      [TRANSACTIONKEYS.signature]: transaction.signature,
      [TRANSACTIONKEYS.applyBlockHeight]: transaction.applyBlockHeight,
      [TRANSACTIONKEYS.effectiveBlockHeight]: transaction.effectiveBlockHeight,
      [TRANSACTIONKEYS.asset]: transaction.asset,
    };
    transaction.senderSecondPublicKey &&
      (compressedTr[TRANSACTIONKEYS.senderSecondPublicKey] = transaction.senderSecondPublicKey);
    transaction.recipientId &&
      (compressedTr[TRANSACTIONKEYS.recipientId] = transaction.recipientId);
    if (transaction.rangeType !== RANGE_TYPE.EMPTY) {
      transaction.rangeType && (compressedTr[TRANSACTIONKEYS.rangeType] = transaction.rangeType);
      transaction.range && (compressedTr[TRANSACTIONKEYS.range] = transaction.range);
    }
    transaction.signSignature &&
      (compressedTr[TRANSACTIONKEYS.signSignature] = transaction.signSignature);
    transaction.fromMagic !== magic &&
      (compressedTr[TRANSACTIONKEYS.fromMagic] = transaction.fromMagic);
    transaction.toMagic !== magic && (compressedTr[TRANSACTIONKEYS.toMagic] = transaction.toMagic);
    transaction.dappid && (compressedTr[TRANSACTIONKEYS.dappid] = transaction.dappid);
    transaction.lns && (compressedTr[TRANSACTIONKEYS.lns] = transaction.lns);
    transaction.sourceIP && (compressedTr[TRANSACTIONKEYS.sourceIP] = transaction.sourceIP);
    transaction.remark && (compressedTr[TRANSACTIONKEYS.remark] = transaction.remark);
    transaction.storageKey && (compressedTr[TRANSACTIONKEYS.storageKey] = transaction.storageKey);
    transaction.storageValue &&
      (compressedTr[TRANSACTIONKEYS.storageValue] = transaction.storageValue);
    return compressedTr;
  }
  compressionTransactionInBlockJson(trsInBlock: BFChainCore.TransactionInBlockJSON) {
    const { transaction, assetPrealnum } = trsInBlock;
    const compressedTr = this.compressionTransactionJson(transaction);
    const addressSet = new Set<string>();
    this.getAddresses(trsInBlock.transaction, addressSet);
    const compressedTrsInBlock: BFChainCoreTools.DatabaseReader.CompressedTransactionInBlockWithoutTindexInsertModel =
      {
        [TRANSACTIONINBLOCKKEYS.height]: trsInBlock.height,
        [TRANSACTIONINBLOCKKEYS.tIndex]: trsInBlock.tIndex,
        [TRANSACTIONINBLOCKKEYS.signature]: trsInBlock.signature,
        [TRANSACTIONINBLOCKKEYS.transaction]: compressedTr,
        [TRANSACTIONINBLOCKKEYS.addresses]: [...addressSet],
        [TRANSACTIONINBLOCKKEYS.parentId]: "",
        [TRANSACTIONINBLOCKKEYS.children]: [],
      };
    assetPrealnum &&
      (compressedTrsInBlock[TRANSACTIONINBLOCKKEYS.assetRestNum] = {
        [TRANSACTIONASSETRESTNUMKEY.remainAssetNum]: assetPrealnum.remainAssetPrealnum,
        [TRANSACTIONASSETRESTNUMKEY.frozenMainAssetNum]: assetPrealnum.frozenMainAssetPrealnum,
      });
    trsInBlock.signSignature &&
      (compressedTrsInBlock[TRANSACTIONINBLOCKKEYS.signSignature] = trsInBlock.signSignature);
    return compressedTrsInBlock;
  }

  static from(
    args: {
      magic: string;
      transactionHelper: TransactionHelper;
    },
    moduleMap = new ModuleStroge(),
  ) {
    return Resolve(
      DatabaseReader,
      moduleMap.installMask(
        new ModuleStroge([
          [DATABASE_READER_INJECT_ARGS.magic, args.magic],
          [DATABASE_READER_INJECT_ARGS.transactionHelper, args.transactionHelper],
        ]),
      ),
    );
  }
}
