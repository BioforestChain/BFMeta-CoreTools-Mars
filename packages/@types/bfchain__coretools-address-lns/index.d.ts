import "@bfchain/coretools-typings";
import "./@types";
export * from "./addressLns";
import { AddressLns } from "./addressLns";
import { ModuleStroge } from "@bfchain/util-dep-inject";
export declare class BFChainAddressLns {
    addressLns: AddressLns;
    moduleMap: ModuleStroge;
    constructor(addressLns: AddressLns, moduleMap: ModuleStroge);
}
export declare function BFChainAddressLnsFactory(moduleMap?: ModuleStroge): BFChainAddressLns;
