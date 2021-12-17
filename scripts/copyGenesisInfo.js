// @ts-check
const fs = require("fs");
const path = require("path");
const { removeFiles, copyFile } = require("./copyFile");

// const sourceRootPath = path.resolve(__dirname, "../genesisInfos");
const sourceRootPath = path.resolve(__dirname, "../genesisInfosJson");
const targetRootPath = path.resolve(
  __dirname,
  "../packages/obtain-genesis-info/build/cjs/genesisInfos",
);
const sourceJsonRootPath = path.resolve(__dirname, "../genesisInfosJson");
const targetJsonRootPath = path.resolve(
  __dirname,
  "../packages/obtain-genesis-info/build/cjs/genesisInfosJson",
);

if (!fs.existsSync(sourceRootPath)) {
  throw new Error(`要拷贝的源文件不存在 ${sourceRootPath}`);
}
if (fs.existsSync(targetRootPath)) {
  removeFiles(targetRootPath);
}

if (fs.existsSync(targetJsonRootPath)) {
  removeFiles(targetJsonRootPath);
}

fs.mkdirSync(targetRootPath, { recursive: true });
fs.mkdirSync(targetJsonRootPath, { recursive: true });

copyFile(sourceRootPath, targetRootPath);

copyFile(sourceJsonRootPath, targetJsonRootPath);
