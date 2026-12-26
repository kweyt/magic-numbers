import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    sortImports: {},
    sortPackageJson: { sortScripts: true },
  },

  lint: {
    categories: {
      correctness: "error",
      nursery: "warn",
      pedantic: "error",
      perf: "error",
      restriction: "error",
      style: "error",
      suspicious: "error",
    },
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    plugins: ["eslint", "import", "node", "oxc", "typescript", "unicorn"],
    rules: {
      "import/group-exports": "off",
      "import/no-default-export": "off",
      "import/no-named-export": "off",
      "import/prefer-default-export": "off",
      "no-magic-numbers": ["error", { ignoreEnums: true }],
      "one-var": "off",
    },
  },

  pack: {
    dts: {
      generator: "tsrs",
    },
    entry: ["src/index.ts", "src/data.ts", "src/http.ts", "src/time.ts"],
    exports: true,
  },

  staged: {
    "*": "vp check --fix",
  },
});
