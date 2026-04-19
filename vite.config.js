const { defineConfig } = require("vite");
const vue = require("@vitejs/plugin-vue");
const styleImport = require("vite-plugin-style-import").default;

module.exports = defineConfig({
  plugins: [
    vue(),
    styleImport({
      libs: [
        {
          libraryName: "element-plus",
          esModule: true,
          ensureStyleFile: true,
          resolveStyle: (name) => `element-plus/lib/theme-chalk/${name}.css`,
          resolveComponent: (name) => `element-plus/lib/${name}`,
        },
      ],
    }),
  ],
  base: "./",
  server: {
    host: "localhost",
    port: 3001,
  },
  resolve: {
    alias: {
      "@": "/src",
      views: "/src/views",
      components: "/src/components",
      utils: "/src/utils",
      less: "/src/less",
      assets: "/src/assets",
      com: "/src/components",
      store: "/src/store",
      mixins: "/src/mixins",
    },
  },
});
