import { TransactionBase } from "./_txbase";
import { MacroCallTransaction, BFChainCore } from "@bfchain/core";
declare class MyMacroCall extends TransactionBase<MacroCallTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.MacroCallAssetJSON, bfchainCore: BFChainCore): Promise<MacroCallTransaction>;
    generateMacroCall(argv: BFChainCoreTools.MyTransactionArgv, call: BFChainCore.MacroCallJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<MacroCallTransaction>;
}
export declare const myMacroCall: MyMacroCall;
export {};
