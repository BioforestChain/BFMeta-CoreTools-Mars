import { TransactionBase } from "./_txbase";
import { LocationNameTransaction, BFChainCore } from "@bfchain/core";
declare class MyLocationName extends TransactionBase<LocationNameTransaction> {
    getTransactionWithoutSignature(argv: BFChainCoreTools.MyTransactionOptions, asset: BFChainCore.LocationNameAssetJSON, bfchainCore: BFChainCore): Promise<LocationNameTransaction>;
    generateLocationName(argv: BFChainCoreTools.MyTransactionArgv, locationName: BFChainCore.LocationNameJSON, accountPowInfo: BFChainCoreTools.AccountPowInfoModel, bfchainCore: BFChainCore): Promise<LocationNameTransaction>;
}
export declare const myLocationName: MyLocationName;
export {};
