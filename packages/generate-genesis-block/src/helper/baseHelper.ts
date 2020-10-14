import { BFChainCoreFactory, ConfigHelper, PARITY_BIT_MAPPING } from "@bfchain/core";
import { NodeJsCryptoHelper, NodeJsKeypairHelper, Ed2curveHelper } from "./coreHelper";
import { config } from "./config";

export class BaseHelper {
  getConfig() {
    return config;
  }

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

  /**
   * 数组乱序
   *
   * @param arr
   */
  shuffle(arr: any[]) {
    let i = arr.length;
    while (i) {
      const j = Math.floor(Math.random() * i--);
      [arr[j], arr[i]] = [arr[i], arr[j]];
    }
    return arr;
  }

  calcParityBit(magic: string) {
    let sumMagic = 0;
    for (let i = 0; i < magic.length; i++) {
      sumMagic += magic.charCodeAt(i);
    }
    return sumMagic % 36;
  }

  getRandomString(strLength: number) {
    // magic 4 位
    const words: (string | number)[] = [];
    for (let i = 0; i < 10; i++) {
      words[words.length] = i;
    }
    for (let i = 65; i < 91; i++) {
      words[words.length] = String.fromCharCode(i);
    }
    const randomWrods = this.shuffle(words);
    let newMagic = "";
    for (let i = 0; i < strLength; i++) {
      newMagic += randomWrods[Math.floor(Math.random() * strLength)];
    }
    const parityBitCode = this.calcParityBit(newMagic);
    const mapKey = `P_${parityBitCode}` as BFChainCore.PARITY_BIT_MAPPING;
    newMagic += PARITY_BIT_MAPPING[mapKey];
    return newMagic;
  }

  /**
   * 获取随机的网络标识符
   *
   */
  getRandomMagic() {
    return this.getRandomString(4);
  }

  /**
   * 获取随机的 dappid
   *
   */
  getRandomDAppid() {
    return this.getRandomString(7);
  }

  /**
   * 获取随机的链资产名
   *
   */
  getRandomAssetType() {
    const assetTypeLength = 3 + Math.floor(Math.random() * 3);
    const words: string[] = [];
    for (let i = 65; i < 91; i++) {
      words[words.length] = String.fromCharCode(i);
    }
    const randomWrods = this.shuffle(words);
    let newAssetType = "";
    for (let i = 0; i < assetTypeLength; i++) {
      newAssetType += randomWrods[Math.floor(Math.random() * randomWrods.length)];
    }
    return newAssetType;
  }
}
