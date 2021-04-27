// @ts-check

const fs = require("fs");
const path = require("path");
const rootPath = path.resolve(process.cwd(), "./node_modules");

function rmDir(targetPath) {
  if (!fs.existsSync(targetPath)) {
    return;
  }
  const files = fs.readdirSync(targetPath);
  for (const file of files) {
    const curPath = `${targetPath}/${file}`;
    if (fs.statSync(curPath).isDirectory()) {
      rmDir(curPath);
    } else {
      fs.unlinkSync(curPath);
    }
  }
  fs.rmdirSync(targetPath);
}

rmDir(rootPath);
