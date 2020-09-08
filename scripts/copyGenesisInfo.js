// @ts-check
const fs = require("fs");
const path = require("path");
const rootPath = path.resolve(__dirname, "../genesisInfos");
const olRootPath = path.resolve(__dirname, "../onlineGenesisInfo");
const targetRootPath = path.resolve(__dirname, "../packages/obtain-genesis-info/build/cjs");
if (!fs.existsSync(olRootPath)) {
  fs.mkdirSync(olRootPath, { recursive: true });
}
if (!fs.existsSync(targetRootPath)) {
  throw new Error(`${targetRootPath} not exist, build at first`);
}
const targetPath = targetRootPath + "/genesisInfos";

if (fs.existsSync(targetPath)) {
  removeFiles(targetPath);
}
fs.mkdirSync(targetPath, { recursive: true });

function removeFiles(targetPath) {
  if (!fs.existsSync(targetPath)) {
    return;
  }
  if (fs.statSync(targetPath).isDirectory()) {
    const files = fs.readdirSync(targetPath);
    for (const file of files) {
      const curPath = targetPath + "/" + file;
      if (fs.statSync(curPath).isDirectory()) {
        // 递归获取文件夹
        removeFiles(curPath);
      } else {
        fs.unlinkSync(curPath);
      }
    }
    fs.rmdirSync(targetPath);
  } else {
    fs.unlinkSync(targetPath);
  }
}

function copyFile(rootPath) {
  const files = fs.readdirSync(rootPath);

  for (const file of files) {
    if (file === "test") {
      continue;
    }

    const sourceFilePath = `${rootPath}/${file}`;
    const targetFilePath = `${targetPath}/${file}`;

    fs.writeFileSync(targetFilePath, fs.readFileSync(sourceFilePath));

    console.log(`copy file ${sourceFilePath}`);
  }
}

copyFile(rootPath);

copyFile(olRootPath);
