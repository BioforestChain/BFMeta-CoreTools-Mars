import type { MarkTransaction } from "@bfchain/core-model";
import type { BaseHelper } from "@bfchain/core-helper-type";
import type { BlockHelper } from "@bfchain/core-helper-block";
import type { ChainTimeHelper } from "@bfchain/core-helper-chain-time";
import type { TransactionCore } from "@bfchain/core-transaction";
export declare class AddressLns {
    private __getKeypairFromSecret;
    private __getSecondKeypairFromSecretAndSecondSecret;
    private __getAccountBySecretAndSecondSecret;
    generateMarkTransaction(argv: BFChainCoreTools.AddressLns.MarkTransactionArgv, mark: BFChainCore.MarkJSON, transactionCore: TransactionCore, chainTimeHelper: ChainTimeHelper, blockHelper: BlockHelper): Promise<MarkTransaction>;
    getPeerFromMarkTransaction(markTransaction: BFChainCore.MarkTransactionJSON | MarkTransaction, baseHelper: BaseHelper): {
        ip: string;
        mac: string;
    } | undefined;
}
