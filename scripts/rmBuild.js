// @ts-check
const fs = require("fs");
const path = require("path");
const rootPath = path.resolve(__dirname, "../packages");
const genesisSecretsPath = path.resolve(__dirname, "../genesisSecrets");
const genesisBlockPath = path.resolve(rootPath, "../genesisInfos");
const genesisBlockJsonPath = path.resolve(rootPath, "../genesisInfosJson");

const { matchRemover } = require("@bfchain/devkit");

matchRemover(
  rootPath,
  (file, fullpath, deep) =>
    deep === 2 && fs.statSync(fullpath).isDirectory() && file.includes("build"),
  2,
);
matchRemover(genesisSecretsPath, (_) => true);
matchRemover(genesisBlockPath, (_) => true);
matchRemover(genesisBlockJsonPath, (_) => true);
