// @ts-check
const fs = require("fs");
const path = require("path");
const rootpath = path.resolve(__dirname, "../packages");

const dependencies = {
  "@bfchain/core": "^5.18.13",
  "@bfchain/license": "^3.0.12",
  "@bfchain/protobuf": "4.1.6",
  "@bfchain/util": "^4.10.14",
};

function package() {
  const files = fs.readdirSync(rootpath);
  for (const file of files) {
    const filepath = `${rootpath}/${file}/package.json`;
    const package = JSON.parse(fs.readFileSync(filepath).toString());
    for (const pkg in dependencies) {
      if (package.dependencies && package.dependencies[pkg]) {
        package.dependencies[pkg] = dependencies[pkg];
      }
    }
    fs.writeFileSync(filepath, JSON.stringify(package, null, 2));
  }
}

package();
