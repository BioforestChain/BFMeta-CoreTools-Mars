// @ts-check
const fs = require("fs");
const path = require("path");
const rootpath = path.resolve(__dirname, "../packages");

const dependencies = {
  "@bfchain/core": "5.8.2-dev.0",
  "@bfchain/license": "^2.0.3",
  "@bfchain/protobuf": "^4.0.3",
  "@bfchain/secret": "^2.1.2",
  "@bfchain/util": "^4.4.5",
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
