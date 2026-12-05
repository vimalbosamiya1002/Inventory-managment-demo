const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "dist");

const packageJson = require("../package.json")

fs.rmSync(output, {

    recursive: true,
    force: true
});

fs.mkdirSyncoutput(output, {

    recursive: true,
});

fs.cpSync (
path.join(root,"public"),
   output, { recursive: true}
);