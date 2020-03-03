// @ts-check
const fs = require("fs");
const path = require("path");
const rootpath = path.resolve(__dirname, "../packages");

const filename = ".npmignore";

const sourceFilePath = path.resolve(__dirname, `../${filename}`);

function copyNpmignore() {
  const files = fs.readdirSync(rootpath);

  const npmignore = fs.readFileSync(sourceFilePath);

  for (const file of files) {
    if (file === "test") {
      continue;
    }
    const targetDirPath = `${rootpath}/${file}`;

    fs.writeFileSync(`${targetDirPath}/${filename}`, npmignore);

    console.log(`copy npmignore to ${targetDirPath}`);
  }
}

copyNpmignore();

function overwrite() {
  const files = fs.readdirSync(rootpath);

  for (const file of files) {
    if (file === "test") {
      continue;
    }

    const filepath = `${rootpath}/${file}/package.json`;

    const package = JSON.parse(fs.readFileSync(filepath).toString());

    delete package.files;

    fs.writeFileSync(filepath, JSON.stringify(package, null, 2));

    console.log(`overwrite package ${filepath}`);
  }
}

overwrite();
