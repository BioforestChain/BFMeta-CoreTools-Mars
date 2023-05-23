import type { ChannelClient } from "./channelHelper";
import { BFChainCore } from "@bfchain/core";
export declare class DuplexInstallEvents {
    private bfchainCore;
    constructor(bfchainCore: BFChainCore);
    install(channelClient: ChannelClient, netInterfaceId: string): void;
}
