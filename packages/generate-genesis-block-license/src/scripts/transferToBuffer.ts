import * as fs from "fs";
import { GenesisBlock } from "@bfchain/core";
const genesisInfosJSONPath = process.cwd() + "/genesisInfosJSON";
const genesisBlockPath = process.cwd() + "/genesisInfos";
(async () => {
  try {
    /**
     * 这里将genesisInfosJSON中的license，转为buffer存到genesisInfos中
     */
    const files = fs.readdirSync(genesisInfosJSONPath);
    for (const file of files) {
      if (file.includes("genesisBlock")) {
        const nameArray = file.split("-");
        const filepath = `${genesisInfosJSONPath}/${file}`;
        // @TODO 还没实现
        // const genesisBlock: BFChainCore.BlockJSON<BFChainCore.GenesisBlockRemarkJSON> = JSON.parse(
        //   fs.readFileSync(filepath).toString(),
        // );
        // createLicense(options, genesisBlock, nameArray[2]);
        throw new Error(`not impl`)
        // console.log(``)
        // 
      }
    }
  } catch (e) {
    console.log(e);
  }
})();
