// @ts-check
const fs = require("fs");
const path = require("path");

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

function copyFile(rootPath, targetPath) {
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

exports.removeFiles = removeFiles;
exports.copyFile = copyFile;
