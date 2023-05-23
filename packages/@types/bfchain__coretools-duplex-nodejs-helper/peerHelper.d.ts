import { BFChainCore } from "@bfchain/core";
import { PeerSearcher } from "./peerSearcher";
export declare class PeerHelper {
    private bfchainCore;
    constructor(bfchainCore: BFChainCore);
    install(address?: string, serverPort?: number): PeerSearcher;
}
