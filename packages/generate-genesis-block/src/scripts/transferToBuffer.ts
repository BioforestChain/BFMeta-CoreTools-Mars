import * as fs from "node:fs";
import { BNID_TYPE } from "@bfchain/core";
import { CoreHelper } from "@bfchain/coretools-helper-core";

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

    const coreHelper = new CoreHelper();

    const core = coreHelper.getBFChainCoreFactory("testnet", {
      asset: {
        genesisAsset: {
          chainName: "bfchain",
          assetType: "BFT",
          magic: "E00EI",
          bnid: BNID_TYPE.TESTNET,
          rewardPerBlock: {
            heights: [1],
            rewards: ["888", "0"],
          },
        },
      },
    } as any);

    for (const file of files) {
      if (file.includes("genesisBlock")) {
        const filepath = `${genesisBlockJSONPath}/${file}`;
        const genesisBlockJson: BFChainCore.BlockJSON<BFChainCore.GenesisBlockAssetJSON> =
          JSON.parse(fs.readFileSync(filepath).toString());

        const height = await core.patchInstaller.getPatchEffectiveAfterHeightByVersion(
          genesisBlockJson.version,
        );

        await core.patchInstaller.changeHeight(height);

        const block = await core.block.recombineBlock(genesisBlockJson);

        const filename = file.slice(0, file.indexOf(".json"));
        const data = `exports.genesisBlock = ${JSON.stringify(block.getBytes())}`;
        fs.writeFileSync(`${genesisBlockPath}/${filename}.js`, data);
        console.log(`transfer ${file} to buffer`);
      }
    }
  } catch (e) {
    console.log(e);
  }
})();
