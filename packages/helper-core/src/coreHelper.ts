import * as crypto from "crypto";
import { keypairHelper } from "@bfchain/core-crypto-tweetnacl";
import { ed2curveHelper } from "@bfchain/core-crypto-ed2curve";
import { BFChainCoreFactory, ConfigHelper } from "@bfchain/core";

class CryptoHelper implements BFChainCore.CryptoHelperInterface {
  sha256(): BFChainCore.CryptoAsyncHash;
  sha256(data: BFChainUtil.BinaryLike): BFChainUtil.PromiseMaybe<Buffer>;
  sha256(data?: any): any {
    const hash = crypto.createHash("sha256");
    if (data) {
      return hash.update(data).digest();
    }
    return hash;
  }
  md5(): BFChainCore.CryptoAsyncHash;
  md5(data: BFChainUtil.BinaryLike): BFChainUtil.PromiseMaybe<Buffer>;
  md5(data?: any): any {
    const hash = crypto.createHash("md5");
    if (data) {
      return hash.update(data).digest();
    }
    return hash;
  }
  ripemd160(): BFChainCore.CryptoAsyncHash;
  ripemd160(data: BFChainUtil.BinaryLike): BFChainUtil.PromiseMaybe<Buffer>;
  ripemd160(data?: any): any {
    const hash = crypto.createHash("ripemd160");
    if (data) {
      return hash.update(data).digest();
    }
    return hash;
  }
}

export const NodeJsCryptoHelper = new CryptoHelper();

export const NodeJsKeypairHelper: BFChainCore.KeypairHelperInterface = keypairHelper;

export const Ed2curveHelper: BFChainCore.Ed2curveHelperInterface = ed2curveHelper;

export class CoreHelper {
  getBFChainCoreFactory(
    netType: string,
    genesisBlock: BFChainCore.BlockJSON<BFChainCore.GenesisBlockAssetJSON>,
  ) {
    return BFChainCoreFactory({
      config: new ConfigHelper(genesisBlock, netType),
      Buffer: Buffer as any,
      cryptoHelper: NodeJsCryptoHelper,
      keypairHelper: NodeJsKeypairHelper,
      ed2curveHelper: Ed2curveHelper,
    });
  }
}
