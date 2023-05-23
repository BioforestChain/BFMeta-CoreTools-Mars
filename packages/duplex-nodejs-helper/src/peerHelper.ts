import { BFChainCore } from "@bfchain/core";
import { Injectable, ModuleStroge, Resolvable, Resolve, Inject } from "@bfchain/util";
import { PeerSearcher, PEER_SEARCHER_ARGS } from "./peerSearcher";

@Injectable()
export class PeerHelper {
  constructor(private bfchainCore: BFChainCore) {}

  install(
    address = (this.bfchainCore.config.genesisBlock as BFChainCore.GenesisBlock).transactions[0]
      .transaction.senderId,
    serverPort = 8888,
  ) {
    const peerSearcher = Resolve(
      PeerSearcher,
      this.bfchainCore.moduleMap.installMask(
        new ModuleStroge([
          [PEER_SEARCHER_ARGS.ADDRESS, address],
          [PEER_SEARCHER_ARGS.SERVER_PORT, serverPort],
        ]),
      ),
    );
    return peerSearcher;
  }
}
