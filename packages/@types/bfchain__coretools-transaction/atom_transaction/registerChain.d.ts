import { TransactionBase } from "./_txbase";
import { RegisterChainTransaction, BFChainCore } from "@bfchain/core";
declare class MyRegisterChain extends TransactionBase<RegisterChainTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.RegisterChainAssetJSON, bfchainCore: BFChainCore): Promise<RegisterChainTransaction>;
    generateRegisterChain(argv: BFChainCoreTools.MyTransactionArgv, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, genesisBlockHexString: string, bfchainCore: BFChainCore): Promise<RegisterChainTransaction>;
}
export declare const myRegisterChain: MyRegisterChain;
export {};
