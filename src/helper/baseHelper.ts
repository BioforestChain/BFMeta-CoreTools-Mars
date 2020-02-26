import * as path from "path";
import { BFChainCoreFactory, ConfigHelper } from "@bfchain/core";
import { NodeJsCryptoHelper, NodeJsKeypairHelper, Ed2curveHelper } from "./coreHelper";
import { subTestnet, subMainnet } from "./subBaseData";
import { config } from "./config";
import { CHAIN_TYPE } from "./constants";

class BaseHelper {
    getConfig() {
        return config;
    }

    getBFChainCoreFactory(netType: string, genesisBlock: BFChainCore.BlockJSON<BFChainCore.GenesisBlockRemarkJSON>) {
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

    /**
     * 获取随机的网络标识符
     *
     */
    getRandomMagic() {
        // 9 - 16
        const magicLength = 9 + Math.floor(Math.random() * 8);
        const words: (number | string)[] = [];
        for (let i = 0; i < 10; i++) {
            words[words.length] = i;
        }
        for (let i = 65; i < 91; i++) {
            words[words.length] = String.fromCharCode(i);
        }
        const randomWrods = this.shuffle(words);
        let newMagic = "";
        for (let i = 0; i < magicLength; i++) {
            newMagic += randomWrods[Math.floor(Math.random() * magicLength)];
        }
        return newMagic;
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

export const baseHelper = new BaseHelper();
