import type {} from "@bfchain/core";
import "@bfchain/coretools-typings";

import "./@types";

export * from "./addressLns";

import { AddressLns } from "./addressLns";
import { Injectable, ModuleStroge, Resolve } from "@bfchain/util-dep-inject";

@Injectable()
export class BFChainAddressLns {
  constructor(public addressLns: AddressLns, public moduleMap: ModuleStroge) {}
}

export function BFChainAddressLnsFactory(moduleMap = new ModuleStroge()) {
  return Resolve(BFChainAddressLns, moduleMap);
}
