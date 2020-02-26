# @bfchain/genesisBlock

    BFChain 创世块工具类。

# 安装

    npm install --save @bfchain/genesisBlock

# 使用

    提供生成创世块的函数，根据配置导出一个存在包内的创世块。

```js
import { GenerateGenesisBlock, BFChainGenesisBlock, FORGE_INTERVAL, CHAIN_TYPE } from "@bfchain/genesisBlock";
import { BNID_TYPE } from "@bfchain/core";
import { LANGUAGE_TYPE } from "@bfchain/secret";

(async () => {
    const generateBlockOptions: BFChainGenesisBlock.GenerateBlockConfigOptins = {
        bnidType: BNID_TYPE.MAINNET,
        chainType: CHAIN_TYPE.MAIN_CHAIN,
        useLocalSecret: true,
        randomMagic: false,
        secretLanguage: LANGUAGE_TYPE.ENGLISH,
    };
    const generator = new GenerateGenesisBlock(/* generateBlockOptions */);
    await generator.generateGenesisBlock();

    const options: BFChainGenesisBlock.ConfigOptions = {
        bnidType: BNID_TYPE.MAINNET,
        chainName: "bfchain",
        chainAssetType: "bft",
        blockPerRound: 57,
        forgeInterval: FORGE_INTERVAL["128_SECONDS"],
    };
    const bfchainGenesisBlock = new BFChainGenesisBlock(/* options */);

    const genesisBlock = bfchainGenesisBlock.getGenesisBlock();

    console.log(genesisBlock);
})();
```
