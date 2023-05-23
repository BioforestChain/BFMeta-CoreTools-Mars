import type { ChannelClient } from "./channelHelper";
import { Injectable } from "@bfchain/util";
import { NewTransactionStatus, BFChainCore } from "@bfchain/core";

@Injectable()
export class DuplexInstallEvents {
  constructor(private bfchainCore: BFChainCore) {}

  install(channelClient: ChannelClient, netInterfaceId: string) {
    // 接收到查询交易请求，仅支持 and 查询
    channelClient.on("onQueryTransaction", async (req) => {
      if (!req.query) {
        throw new Error("Invalid query arguments");
      }

      return {} as any;
    });

    // 接收到新交易
    channelClient.on("onNewTransaction", async (data) => {
      let trMinFee: string = "1";
      const { transaction } = data;
      try {
        return {
          newTrsStatus: NewTransactionStatus.InUnconfirmQuene,
          minFee: trMinFee,
        };
      } catch (e) {
        console.error(e);
      }
    });

    // 接收到查询区块请求，仅支持 and 查询
    channelClient.on("onQueryBlock", async (req) => {
      if (!req.query) {
        throw new Error("Invalid query arguments");
      }

      const query = req.query;

      if (query.height === 1) {
        return {
          block: await this.bfchainCore.block.fromJSON(this.bfchainCore.config.genesisBlock),
        };
      }
      return undefined;
    });

    // 接收到新区块
    channelClient.on("onNewBlock", async (data) => {
      // TODO 这里收到区块时，如果是不可信节点，则再去验证一下他可不可信，或者说调用core包的判断方法后，如果是merge的话则证明是可信。
      return {};
    });
    channelClient.onError((err) => {
      console.error(channelClient.address, err);
    });
  }
}
