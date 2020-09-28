// @ts-check
const fs = require("fs");
const path = require("path");
const { copyFile } = require("./copyFile");
const targetRootPath = path.resolve(__dirname, "../genesisInfosJson");
const onlineRootPath = path.resolve(__dirname, "../onlineGenesisInfo");

if (!fs.existsSync(onlineRootPath)) {
  fs.mkdirSync(onlineRootPath, { recursive: true });
}
if (!fs.existsSync(targetRootPath)) {
  fs.mkdirSync(onlineRootPath, { recursive: true });
}

copyFile(onlineRootPath, targetRootPath);
