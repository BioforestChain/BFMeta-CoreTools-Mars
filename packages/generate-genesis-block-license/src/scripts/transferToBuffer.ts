import * as fs from "fs";

const genesisInfosPath = process.cwd() + "/genesisInfos";
const genesisInfosJsonPath = process.cwd() + "/genesisInfosJSON";

if (!fs.existsSync(genesisInfosPath)) {
  fs.mkdirSync(genesisInfosPath, { recursive: true });
}

(async () => {
  try {
    /**
     * 这里将 genesisInfosJSON 中的 license，转为 buffer 存到 genesisInfos 中
     */
    const files = fs.readdirSync(genesisInfosJsonPath);
    for (const file of files) {
      if (file.includes("license")) {
        const filepath = `${genesisInfosJsonPath}/${file}`;
        const licenseJson: BFChainLicense.LicenseJSON = JSON.parse(
          fs.readFileSync(filepath).toString(),
        );
        const filename = file.slice(0, file.indexOf(".json"));
        const data = `exports.genesisBlockLicense = ${JSON.stringify(
          Buffer.from(JSON.stringify(licenseJson)),
        )}`;
        fs.writeFileSync(`${genesisInfosPath}/${filename}.js`, data);
        console.log(`transfer ${file} to buffer`);
      }
    }
  } catch (e) {
    console.log(e);
  }
})();
