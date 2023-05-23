// @ts-check
const fs = require("node:fs");
const path = require("node:path");
const rootpath = path.resolve(__dirname, "../packages");

const dependencies = {
  "@bfchain/core": "8.0.92-dev.0",
  "@bfchain/license": "~4.0.5",
  "@bfchain/protobuf": "~4.1.13",
  "@bfchain/util": "~4.12.44",
  "@bfchain/duplex": "~5.0.3",
};

function package() {
  const files = fs.readdirSync(rootpath);
  for (const file of files) {
    if (file === "@types") {
      continue;
    }
    const filepath = `${rootpath}/${file}/package.json`;
    const package = JSON.parse(fs.readFileSync(filepath).toString());
    for (const pkg in dependencies) {
      if (package.dependencies) {
        for (const key in package.dependencies)
          if (key === pkg || key.includes(`${pkg}-`)) {
            package.dependencies[key] = dependencies[pkg];
          }
      }
    }
    fs.writeFileSync(filepath, JSON.stringify(package, null, 2));
  }
}

package();
