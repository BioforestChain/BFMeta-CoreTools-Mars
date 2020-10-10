import * as fs from "fs";
import { GenesisBlock } from "@bfchain/core";

const genesisBlockJSONPath = process.cwd() + "/genesisInfosJSON";
const genesisBlockPath = process.cwd() + "/genesisInfos";

if (!fs.existsSync(genesisBlockPath)) {
  fs.mkdirSync(genesisBlockPath, { recursive: true });
}

(async () => {
  try {
    /**
     * 这里将genesisInfosJSON中的创世块，转为buffer存到genesisInfos中
     */
    const files = fs.readdirSync(genesisBlockJSONPath);
    for (const file of files) {
      if (file.includes("genesisBlock")) {
        const filepath = `${genesisBlockJSONPath}/${file}`;
        const genesisBlock: BFChainCore.BlockJSON<BFChainCore.GenesisBlockRemarkJSON> = JSON.parse(
          fs.readFileSync(filepath).toString(),
        );
        const filename = file.slice(0, file.indexOf(".json"));
        const data = `exports.genesisBlock = ${JSON.stringify(
          GenesisBlock.encode(GenesisBlock.fromObject(genesisBlock)).finish(),
        )}`;
        fs.writeFileSync(`${genesisBlockPath}/${filename}.js`, data);
        console.log(`transfer ${file} to buffer`);
      }
    }
  } catch (e) {
    console.log(e);
  }
})();
