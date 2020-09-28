// @ts-check
const fs = require("fs");
const path = require("path");
const { removeFiles, copyFile } = require("./copyFile");

const sourceRootPath = path.resolve(__dirname, "../genesisInfos");
const targetRootPath = path.resolve(
  __dirname,
  "../packages/obtain-genesis-info/build/cjs/genesisInfos",
);

if (!fs.existsSync(sourceRootPath)) {
  throw new Error(`要拷贝的源文件不存在 ${sourceRootPath}`);
}
if (fs.existsSync(targetRootPath)) {
  removeFiles(targetRootPath);
}

fs.mkdirSync(targetRootPath, { recursive: true });

copyFile(sourceRootPath, targetRootPath);
