const { createServer } = require("vite");
const config = {
  ...require("../vite.config.js"),
  configFile: false,
};

async function run() {
  const server = await createServer(config);
  await server.listen();
  server.printUrls();
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
