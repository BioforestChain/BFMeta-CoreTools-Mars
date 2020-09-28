import * as fs from "fs";
import { GenesisBlock } from "@bfchain/core";
const genesisBlockJSONPath = process.cwd() + "/genesisInfosJSON";
const genesisBlockPath = process.cwd() + "/genesisInfos";
(async () => {
  try {
    /**
     * 这里将genesisInfosJSON中的创世块，转为buffer存到genesisInfos中
     */
    const files = fs.readdirSync(genesisBlockJSONPath);
    for (const file of files) {
      if (file.includes("genesisBlock")) {
        const nameArray = file.split("-");
        const filepath = `${genesisBlockJSONPath}/${file}`;
        const genesisBlock: BFChainCore.BlockJSON<BFChainCore.GenesisBlockRemarkJSON> = JSON.parse(
          fs.readFileSync(filepath).toString(),
        );
        fs.writeFileSync(
          `${genesisBlockPath}/${file}`,
          JSON.stringify(GenesisBlock.encode(GenesisBlock.fromObject(genesisBlock)).finish()),
        );
        console.log(`transfer ${file} to buffer`)
      }
    }
  } catch (e) {
    console.log(e);
  }
})();
