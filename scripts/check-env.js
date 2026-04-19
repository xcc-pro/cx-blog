const fs = require("fs");
const path = require("path");

const projectRoot = path.resolve(__dirname, "..");
const nodeVersion = process.versions.node;
const npmVersion = process.env.npm_config_user_agent || "unknown";
const npmrcPath = path.join(projectRoot, ".npmrc");
const nvmrcPath = path.join(projectRoot, ".nvmrc");
const nodeVersionPath = path.join(projectRoot, ".node-version");
const cachePath = path.join(projectRoot, ".npm-cache");
const nodeMajor = Number(nodeVersion.split(".")[0]);

function readFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return null;
  }

  return fs.readFileSync(filePath, "utf8").trim();
}

console.log("Environment Check");
console.log(`- Node.js: v${nodeVersion}`);
console.log(`- npm user agent: ${npmVersion}`);
console.log(`- .nvmrc: ${readFile(nvmrcPath) || "missing"}`);
console.log(`- .node-version: ${readFile(nodeVersionPath) || "missing"}`);
console.log(`- .npmrc: ${readFile(npmrcPath) || "missing"}`);
console.log(`- Local npm cache directory: ${fs.existsSync(cachePath) ? "present" : "not created yet"}`);

if (nodeMajor !== 20) {
  console.log("- Warning: recommended Node version is 20.x. Run `nvm use` or install Node 20.19.0 before installing dependencies.");
} else {
  console.log("- Node version looks good for this project.");
}

if (!fs.existsSync(path.join(projectRoot, "node_modules"))) {
  console.log("- Dependencies are missing. Run `npm install` first.");
} else {
  console.log("- node_modules already exists.");
}

console.log("- Recommended commands:");
console.log("  1. nvm use (or switch to Node 20.19.0 manually)");
console.log("  2. npm install");
console.log("  3. npm run dev");
