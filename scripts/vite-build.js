const { build } = require("vite");
const config = {
  ...require("../vite.config.js"),
  configFile: false,
};

build(config).catch((error) => {
  console.error(error);
  process.exit(1);
});
