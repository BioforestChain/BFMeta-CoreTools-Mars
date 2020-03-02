import { TransactionBase, MyTransactionArgv } from "./_txbase";
import { RANGE_TYPE, TransferAssetTransaction, TransferAssetTransactionFactory, BFChainCore } from "@bfchain/core";

class MyTransferAsset extends TransactionBase {
    async generateTransferAsset(
        argv: MyTransactionArgv,
        transferAsset: {
            sourceChainMagic: string;
            sourceChainName: string;
            assetType: string;
            amount: string;
        },
        accountPowInfo: BFChainGenesisBlock.AccountPowInfoModel,
        bfchainCore: BFChainCore
    ) {
        const { address, publicKey, secondPublicKey, keypair, secondKeypair } = await this.getAccountBySecretAndSecondSecret(
            bfchainCore,
            argv.secret,
            argv.secondSecret
        );
        const txbody = this.getTransactionBody({
            version: this.getVersion(),
            type: bfchainCore.transactionHelper.TRANSFER_ASSET,
            senderId: address,
            senderPublicKey: publicKey,
            senderSecondPublicKey: secondPublicKey,
            recipientId: argv.recipientId,
            rangeType: RANGE_TYPE.EMPTY,
            range: [],
            timestamp: argv.timestamp,
            fee: argv.fee,
            remark: argv.remark || "",
            dappid: argv.dappid || "",
            lns: argv.lns || "",
            sourceIP: argv.sourceIP || "",
            fromMagic: argv.fromMagic || bfchainCore.config.magic,
            toMagic: argv.toMagic || bfchainCore.config.magic,
            applyBlockHeight: argv.applyBlockHeight,
            effectiveBlockHeight: argv.effectiveBlockHeight || bfchainCore.config.maxApplyAndConfirmedBlockHeightDiff,
            storage: {
                key: "assetType",
                value: transferAsset.assetType,
            },
        });

        let trs = await bfchainCore.transaction.createTransaction<TransferAssetTransaction>(
            TransferAssetTransactionFactory,
            txbody,
            {
                transferAsset,
            },
            keypair,
            secondKeypair,
            undefined,
            undefined
        );

        const pow = this.getPowInfo(bfchainCore, argv.applyBlockHeight, accountPowInfo);
        if (pow) {
            trs = await bfchainCore.transaction.transactionPowCalculator(trs, pow, keypair, secondKeypair);
        }

        return trs;
    }
}

export const myTransferAsset = new MyTransferAsset();
