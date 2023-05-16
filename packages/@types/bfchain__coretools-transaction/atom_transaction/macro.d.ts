import { TransactionBase } from "./_txbase";
import { MacroTransaction, BFChainCore } from "@bfchain/core";
declare class MyMacro extends TransactionBase<MacroTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.MacroAssetJSON, bfchainCore: BFChainCore): Promise<MacroTransaction>;
    generateMacro(argv: BFChainCoreTools.MyTransactionArgv, macro: BFChainCore.MacroJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<MacroTransaction>;
}
export declare const myMacro: MyMacro;
export {};
